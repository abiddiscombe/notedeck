import {
  CoordinateExtent,
  ReactFlow,
  ViewportPortal,
  useNodesState,
  type Node,
} from "@xyflow/react";
import { useLiveQuery } from "dexie-react-hooks";
import { useEffect } from "react";

import type { Note as NoteData } from "#/data/models.ts";
import { noteServices } from "#/data/services.ts";

import { Note } from "./note/note";

const nodeTypes = {
  note: Note,
};

type NoteNode = Node<NoteData & Record<string, unknown>, "note">;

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

const toNodeId = (id: NoteData["id"]) => {
  const serializedId = JSON.stringify(id);
  if (serializedId === undefined) {
    throw new Error("Note IDs must be serializable as React Flow node IDs.");
  }
  return serializedId;
};

export const Board = () => {
  const notes = useLiveQuery(() => noteServices.list());
  const [nodes, setNodes, onNodesChange] = useNodesState<NoteNode>([]);

  useEffect(() => {
    if (notes) {
      setNodes(
        notes.map((note) => ({
          id: toNodeId(note.id),
          type: "note",
          position: { x: note.position.x, y: note.position.y },
          data: { ...note },
          dragHandle: ".handle",
          zIndex: note.position.z,
        })),
      );
    }
  }, [notes, setNodes]);

  const handleNodeDragStop = (_: unknown, node: NoteNode) => {
    void noteServices.update(node.data.id, {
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
            }}
            className="bg-app-flow-bg pointer-events-none absolute top-0 left-0 z-0 border-2 border-base-300 shadow-lg"
          />
        </ViewportPortal>
      </ReactFlow>
    </main>
  );
};
