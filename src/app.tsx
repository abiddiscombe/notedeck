import { ReactFlowProvider } from "@xyflow/react";

import { Canvas } from "#/components/blocks/canvas/canvas";
import { Navigation } from "#/components/blocks/navigation/navigation";

import { CheckViewportProvider } from "./providers/check-viewport";

export const App = () => {
  return (
    <ReactFlowProvider>
      <CheckViewportProvider>
        <Canvas />
        <Navigation />
      </CheckViewportProvider>
    </ReactFlowProvider>
  );
};
