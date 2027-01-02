import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
import { markdown } from "@codemirror/lang-markdown";
import { HighlightStyle, syntaxHighlighting, syntaxTree } from "@codemirror/language";
import { EditorSelection, EditorState, type Range, Transaction } from "@codemirror/state";
import {
  type Command,
  Decoration,
  type DecorationSet,
  EditorView,
  keymap,
  ViewPlugin,
  type ViewUpdate,
  WidgetType,
} from "@codemirror/view";
import { Tag, tags } from "@lezer/highlight";
import type { MarkdownConfig } from "@lezer/markdown";
import { useViewport } from "@xyflow/react";
import {
  useEffect,
  useEffectEvent,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { twJoin } from "tailwind-merge";

import type { CanvasNoteModel } from "#/data/models.ts";
import { canvasServices } from "#/data/services-canvas";

const underlineTag = Tag.define();
const underlineDelimiter = { resolve: "Underline", mark: "UnderlineMark" };
const whitespace = /\s|^$/;
const punctuation = /[\p{P}\p{S}]/u;

/** Markdown has no underline, so `__text__` is repurposed from bold (as Discord does). */
const underline: MarkdownConfig = {
  defineNodes: [
    { name: "Underline", style: { "Underline/...": underlineTag } },
    { name: "UnderlineMark", style: tags.processingInstruction },
  ],
  parseInline: [
    {
      name: "Underline",
      before: "Emphasis",
      parse(cx, next, pos) {
        // 95 is "_".
        if (next !== 95 || cx.char(pos + 1) !== 95) {
          return -1;
        }

        // CommonMark flanking rules, so that snake__case is left alone.
        const before = cx.slice(pos - 1, pos);
        const after = cx.slice(pos + 2, pos + 3);
        const spaceBefore = whitespace.test(before);
        const spaceAfter = whitespace.test(after);
        const punctuationBefore = punctuation.test(before);
        const punctuationAfter = punctuation.test(after);
        const leftFlanking = !spaceAfter && (!punctuationAfter || spaceBefore || punctuationBefore);
        const rightFlanking =
          !spaceBefore && (!punctuationBefore || spaceAfter || punctuationAfter);

        return cx.addDelimiter(
          underlineDelimiter,
          pos,
          pos + 2,
          leftFlanking && (!rightFlanking || punctuationBefore),
          rightFlanking && (!leftFlanking || punctuationAfter),
        );
      },
    },
  ],
};

/** Everything not listed here stays enabled: lists, emphasis, inline and fenced code. */
const disabledSyntax: MarkdownConfig = {
  remove: [
    "ATXHeading",
    "SetextHeading",
    "Blockquote",
    "HorizontalRule",
    "IndentedCode",
    "HTMLBlock",
    "LinkReference",
    "HTMLTag",
    "Link",
    "Image",
    "Autolink",
    "Entity",
  ],
};

/** Counts consecutive `char`s from `position`, moving in `step` direction. */
const runLength = (state: EditorState, position: number, step: 1 | -1, char: string) => {
  let length = 0;
  let next = step === 1 ? position : position - 1;

  while (next >= 0 && next < state.doc.length && state.sliceDoc(next, next + 1) === char) {
    length += 1;
    next += step;
  }

  return length;
};

const toggleMark =
  (mark: string): Command =>
  (command) => {
    const { state } = command;
    const size = mark.length;
    const char = mark.charAt(0);

    const transaction = state.changeByRange(({ from, to }) => {
      const run = Math.min(runLength(state, from, -1, char), runLength(state, to, 1, char));
      // An odd run of "*" includes italic: "**" is bold only, "***" is both.
      const isWrapped = size === 1 ? run % 2 === 1 : run >= size;

      if (isWrapped) {
        return {
          changes: [
            { from: from - size, to: from },
            { from: to, to: to + size },
          ],
          range: EditorSelection.range(from - size, to - size),
        };
      }

      return {
        changes: [
          { from, insert: mark },
          { from: to, insert: mark },
        ],
        range: EditorSelection.range(from + size, to + size),
      };
    });

    command.dispatch(state.update(transaction, { scrollIntoView: true, userEvent: "input" }));
    return true;
  };

const formattingKeymap = [
  { key: "Mod-b", run: toggleMark("**") },
  { key: "Mod-i", run: toggleMark("*") },
  { key: "Mod-u", run: toggleMark("__") },
  { key: "Mod-e", run: toggleMark("`") },
];

const markdownHighlight = HighlightStyle.define([
  // Syntax marks: **, *, __, `, -, 1. and the code fence language
  { tag: [tags.processingInstruction, tags.labelName], class: "text-ui-fg-muted" },
  { tag: tags.strong, class: "font-bold" },
  { tag: tags.emphasis, class: "italic" },
  { tag: underlineTag, class: "underline" },
  { tag: tags.monospace, class: "rounded-sm bg-current/10" },
]);

class BulletWidget extends WidgetType {
  toDOM() {
    const bullet = document.createElement("span");
    bullet.textContent = "•";
    bullet.className = "text-ui-fg-muted";
    return bullet;
  }
}

const hidden = Decoration.replace({});
const bullet = Decoration.replace({ widget: new BulletWidget() });

/** Which mark nodes to hide, matched against the parent node they belong to. */
const hiddenParents: Record<string, RegExp> = {
  EmphasisMark: /^(Emphasis|StrongEmphasis)$/,
  UnderlineMark: /^Underline$/,
  CodeMark: /^(InlineCode|FencedCode)$/,
  CodeInfo: /^FencedCode$/,
};

const buildDecorations = ({ state, visibleRanges, hasFocus }: EditorView): DecorationSet => {
  const ranges: Range<Decoration>[] = [];
  const isEditing = (from: number, to: number) =>
    hasFocus && state.selection.ranges.some((range) => range.from <= to && range.to >= from);

  for (const visible of visibleRanges) {
    syntaxTree(state).iterate({
      from: visible.from,
      to: visible.to,
      enter: ({ name, from, to, node }) => {
        const parent = node.parent;

        if (!parent) {
          return;
        }

        // Unordered markers become bullets. Ordered numbers are left as typed.
        if (name === "ListMark" && parent.parent?.name === "BulletList") {
          const line = state.doc.lineAt(from);

          if (!isEditing(line.from, line.to)) {
            ranges.push(bullet.range(from, to));
          }
          return;
        }

        if (hiddenParents[name]?.test(parent.name) && !isEditing(parent.from, parent.to)) {
          ranges.push(hidden.range(from, to));
        }
      },
    });
  }

  return Decoration.set(ranges, true);
};

const hideMarkdownMarks = ViewPlugin.fromClass(
  class {
    decorations: DecorationSet;

    constructor(view: EditorView) {
      this.decorations = buildDecorations(view);
    }

    update(update: ViewUpdate) {
      if (
        update.docChanged ||
        update.selectionSet ||
        update.focusChanged ||
        update.viewportChanged ||
        syntaxTree(update.startState) !== syntaxTree(update.state)
      ) {
        this.decorations = buildDecorations(update.view);
      }
    }
  },
  { decorations: (plugin) => plugin.decorations },
);

// No lineNumbers() or basicSetup, so no gutter is rendered.
const extensions = [
  history(),
  // Listed first to override Mod-i and Mod-u in the default keymaps.
  keymap.of([...formattingKeymap, ...defaultKeymap, ...historyKeymap]),
  // The default base is CommonMark, so tables, task lists and strikethrough are off.
  markdown({
    extensions: [disabledSyntax, underline],
    completeHTMLTags: false,
    pasteURLAsLink: false,
  }),
  syntaxHighlighting(markdownHighlight),
  EditorView.lineWrapping,
  hideMarkdownMarks,
  EditorView.contentAttributes.of({ "aria-label": "Note Content", spellcheck: "true" }),
];

/**
 * CodeMirror injects unlayered CSS, which beats Tailwind v4's layered utilities.
 * The `!` suffix is required wherever CodeMirror sets the same property.
 */
const editorClasses = twJoin(
  // Layout
  "[&_.cm-editor]:h-auto! [&_.cm-scroller]:h-auto! [&_.cm-scroller]:overflow-visible!",
  "[&_.cm-content]:min-h-32! [&_.cm-content]:p-2! [&_.cm-line]:px-0!",
  // Typography: monospace only
  "[&_.cm-scroller]:font-mono! [&_.cm-scroller]:[line-height:inherit]!",
  // Colour: text inherits from the note theme; override with e.g. [&_.cm-content]:text-ui-fg-muted
  "[&_.cm-content]:caret-current! [&_.cm-editor]:bg-transparent!",
  "[&_.cm-editor.cm-focused]:outline-hidden!",
);

type CanvasNoteProseProps = {
  data: CanvasNoteModel;
  handleBringForwards: () => void;
};

export const CanvasNoteProse = ({ data, handleBringForwards }: CanvasNoteProseProps) => {
  const viewRef = useRef<EditorView | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const resizeSessionRef = useRef<{
    pointerId: number;
    startX: number;
    startWidth: number;
    minWidth: number;
    zoom: number;
  } | null>(null);
  const [width, setWidth] = useState(data.position.width);
  const [isResizing, setIsResizing] = useState(false);
  const { zoom } = useViewport();

  // Effect Events always see the latest props without re-creating the editor.
  const createState = useEffectEvent((onFocusChange: (view: EditorView) => void) =>
    EditorState.create({
      doc: data.content.prose,
      extensions: [
        extensions,
        EditorView.updateListener.of((update) => {
          if (update.focusChanged) {
            onFocusChange(update.view);
          }
        }),
      ],
    }),
  );

  const handleFocusChange = useEffectEvent((view: EditorView) => {
    if (view.hasFocus) {
      handleBringForwards();
      return;
    }

    const prose = view.state.doc.toString();

    if (prose !== data.content.prose) {
      void canvasServices.note.update(data.id, { content: { prose } });
    }
  });

  const startWidthResize = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    resizeSessionRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startWidth: width,
      minWidth: Number.parseFloat(window.getComputedStyle(container).minWidth),
      zoom,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setIsResizing(true);
  };

  const updateWidthResize = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const session = resizeSessionRef.current;

    if (!session || session.pointerId !== event.pointerId) {
      return;
    }

    const nextWidth = Math.max(
      session.minWidth,
      session.startWidth + (event.clientX - session.startX) / session.zoom,
    );
    setWidth(nextWidth);
  };

  const finishWidthResize = (event: ReactPointerEvent<HTMLButtonElement>) => {
    const session = resizeSessionRef.current;

    if (!session || session.pointerId !== event.pointerId) {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    const nextWidth = Math.max(
      session.minWidth,
      session.startWidth + (event.clientX - session.startX) / session.zoom,
    );
    resizeSessionRef.current = null;
    setIsResizing(false);
    setWidth(nextWidth);
    if (Math.abs(nextWidth - data.position.width) > 1) {
      void canvasServices.note.update(data.id, { position: { width: nextWidth } });
    }
  };

  const handleResizeKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    const container = containerRef.current;

    if (!container) {
      return;
    }

    const minWidth = Number.parseFloat(window.getComputedStyle(container).minWidth);
    const delta = (event.key === "ArrowRight" ? 10 : -10) / zoom;
    const nextWidth = Math.max(minWidth, width + delta);
    setWidth(nextWidth);
    void canvasServices.note.update(data.id, { position: { width: nextWidth } });
  };

  useEffect(() => {
    if (!resizeSessionRef.current) {
      setWidth(data.position.width);
    }
  }, [data.position.width]);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    const view = new EditorView({
      parent: container,
      state: createState((current) => handleFocusChange(current)),
    });
    viewRef.current = view;

    const contentObserver = new ResizeObserver(() => view.requestMeasure());
    contentObserver.observe(view.contentDOM);

    return () => {
      contentObserver.disconnect();
      view.destroy();
      viewRef.current = null;
    };
  }, []);

  // Apply external changes (sync, another tab) without interrupting typing.
  useEffect(() => {
    const view = viewRef.current;

    if (!view || view.hasFocus || view.state.doc.toString() === data.content.prose) {
      return;
    }

    view.dispatch({
      changes: { from: 0, to: view.state.doc.length, insert: data.content.prose },
      annotations: Transaction.addToHistory.of(false),
    });
  }, [data.content.prose]);

  return (
    <div
      ref={containerRef}
      style={{ width }}
      className={twJoin(
        "relative isolate",
        "nodrag nowheel min-h-32 min-w-[16em] cursor-text",
        "overflow-visible **:overscroll-none!",
        data.content.size == 0 && "text-sm!",
        data.content.size == 1 && "**:text-base!",
        data.content.size == 2 && "text-lg!",
        data.content.size == 3 && "text-xl!",
        editorClasses,
      )}
    >
      <button
        type="button"
        aria-label="Resize note width"
        onPointerDown={startWidthResize}
        onPointerMove={updateWidthResize}
        onPointerUp={finishWidthResize}
        onPointerCancel={finishWidthResize}
        onKeyDown={handleResizeKeyDown}
        className={twJoin(
          "nodrag absolute inset-y-0 right-0 z-10 w-2 cursor-ew-resize touch-none rounded",
          "opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-ui-accent-fg",
          isResizing && "opacity-100",
        )}
      >
        <span
          aria-hidden
          className="absolute inset-y-1 left-1/2 w-px border-r border-dashed border-r-current/50"
        />
      </button>
    </div>
  );
};
