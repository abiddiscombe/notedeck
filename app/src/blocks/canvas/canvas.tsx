import {
  CoordinateExtent,
  ReactFlow,
  ViewportPortal,
  useNodesState,
  useReactFlow,
  type Node,
  type Viewport,
} from "@xyflow/react";
import { useLiveQuery } from "dexie-react-hooks";
import { useEffect, useRef } from "react";

import type { CanvasNoteModel } from "#/data/models.ts";
import { canvasServices } from "#/data/services-canvas";

import { CanvasNote } from "./canvas-note";

const nodeTypes = {
  note: CanvasNote,
};

type NoteNode = Node<CanvasNoteModel & Record<string, unknown>, "note">;

const minZoom = 0.1;
const maxZoom = 1;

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

type CameraPosition = {
  x: number;
  y: number;
  zoom: number;
};

const localStorageKey = "canvas:camera";

const isCameraPosition = (value: unknown): value is CameraPosition => {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  return (
    "x" in value &&
    typeof value.x === "number" &&
    Number.isFinite(value.x) &&
    "y" in value &&
    typeof value.y === "number" &&
    Number.isFinite(value.y) &&
    "zoom" in value &&
    typeof value.zoom === "number" &&
    Number.isFinite(value.zoom) &&
    value.zoom >= minZoom &&
    value.zoom <= maxZoom
  );
};

const getCameraPosition = () => {
  try {
    const savedPosition = localStorage.getItem(localStorageKey);

    if (savedPosition === null) {
      return null;
    }

    const parsedPosition: unknown = JSON.parse(savedPosition);

    if (isCameraPosition(parsedPosition)) {
      return parsedPosition;
    }
  } catch {
    // Do nothing...
  }
};

const setCameraPosition = (position: CameraPosition) => {
  try {
    localStorage.setItem(localStorageKey, JSON.stringify(position));
  } catch {
    // Do nothing...
  }
};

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
  const canvasRef = useRef<HTMLElement>(null);
  const { screenToFlowPosition } = useReactFlow();

  useEffect(() => {
    if (notes) {
      const noteNodes: NoteNode[] = notes.map((note) => ({
        id: toNodeId(note.id),
        type: "note",
        ariaLabel: `Note: ${note.content.prose.trim().slice(0, 100) || "empty"}`,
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

  const handleMoveEnd = (_: unknown, viewport: Viewport) => {
    const bounds = canvasRef.current?.getBoundingClientRect();

    if (!bounds) {
      return;
    }

    const center = screenToFlowPosition({
      x: bounds.left + bounds.width / 2,
      y: bounds.top + bounds.height / 2,
    });

    setCameraPosition({ ...center, zoom: viewport.zoom });
  };

  return (
    <main ref={canvasRef} aria-label="Notes canvas" className="h-dvh bg-ui-bg">
      <ReactFlow
        onInit={(flow) => {
          const cameraPosition = getCameraPosition();

          if (cameraPosition) {
            void flow.setCenter(cameraPosition.x, cameraPosition.y, { zoom: cameraPosition.zoom });
            return;
          }

          /** Set to the default center position */
          void flow.setCenter(flowWidth / 2, flowHeight / 2, { zoom: 1 });
        }}
        nodes={nodes}
        nodeTypes={nodeTypes}
        onMoveEnd={handleMoveEnd}
        onNodesChange={onNodesChange}
        onNodeDragStop={handleNodeDragStop}
        zoomOnPinch={false}
        nodeExtent={flowBounds}
        translateExtent={viewBounds}
        maxZoom={maxZoom}
        minZoom={minZoom}
        snapToGrid
        style={{ backgroundColor: "var(--color-ui-bd)" }}
      >
        <ViewportPortal>
          <div
            aria-hidden="true"
            style={{
              width: flowWidth,
              height: flowHeight,
              backgroundImage: "radial-gradient(circle, var(--color-ui-bd) 1px, transparent 1px)",
              backgroundSize: `20px 20px`,
              zIndex: -1,
            }}
            className="pointer-events-none absolute top-0 left-0 border-2 border-ui-bd bg-ui-bg shadow-lg"
          />
        </ViewportPortal>
      </ReactFlow>
    </main>
  );
};
