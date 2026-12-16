import {
  CoordinateExtent,
  ReactFlow,
  ViewportPortal,
  useNodesState,
  type Node,
} from "@xyflow/react";
import { useLiveQuery } from "dexie-react-hooks";
import { useEffect } from "react";

import type { CanvasNoteModel } from "#/data/models.ts";
import { canvasServices } from "#/data/services-canvas";

import { CanvasNote } from "./canvas-note";

const nodeTypes = {
  note: CanvasNote,
};

type NoteNode = Node<CanvasNoteModel & Record<string, unknown>, "note">;

const flowWidth = 8000;
const flowHeight = 6000;
const flowPadding = 50;

const flowBounds: CoordinateExtent = [
  [0, 0],
  [flowWidth, flowHeight],
];

const viewBounds: CoordinateExtent = [
  [-flowPadding, -flowPadding],
  [flowWidth + flowPadding, flowHeight + flowPadding],
];

const toNodeId = (id: CanvasNoteModel["id"]) => {
  const serializedId = JSON.stringify(id);
  if (serializedId === undefined) {
    throw new Error("Note IDs must be serializable as React Flow node IDs.");
  }
  return serializedId;
};

export const Canvas = () => {
  const notes = useLiveQuery(() => canvasServices.note.list());

  const [nodes, setNodes, onNodesChange] = useNodesState<NoteNode>([]);

  useEffect(() => {
    if (notes) {
      const noteNodes: NoteNode[] = notes.map((note) => ({
        id: toNodeId(note.id),
        type: "note",
        position: { x: note.position.x, y: note.position.y },
        data: { ...note },
        dragHandle: ".handle",
        zIndex: note.position.z,
      }));
      setNodes(noteNodes);
    }
  }, [notes, setNodes]);

  const handleNodeDragStop = (_: unknown, node: NoteNode) => {
    void canvasServices.note.update(node.data.id, {
      position: {
        x: node.position.x,
        y: node.position.y,
      },
    });
  };

  return (
    <main className="h-dvh bg-base-50 dark:bg-base-950">
      <ReactFlow
        onInit={(flow) => {
          /** Set to the default center position */
          void flow.setCenter(flowWidth / 2, flowHeight / 2, { zoom: 1 });
        }}
        nodes={nodes}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onNodeDragStop={handleNodeDragStop}
        nodeExtent={flowBounds}
        translateExtent={viewBounds}
        maxZoom={1}
        minZoom={0.1}
        snapToGrid
        style={{ backgroundColor: "var(--color-app-bg)" }}
      >
        <ViewportPortal>
          <div
            aria-hidden="true"
            style={{
              width: flowWidth,
              height: flowHeight,
              backgroundImage:
                "radial-gradient(circle, var(--color-app-flow-fg) 1px, transparent 1px)",
              backgroundSize: `20px 20px`,
              zIndex: -1,
            }}
            className="bg-app-flow-bg pointer-events-none absolute top-0 left-0 border-2 border-base-300 shadow-lg"
          />
        </ViewportPortal>
      </ReactFlow>
    </main>
  );
};
