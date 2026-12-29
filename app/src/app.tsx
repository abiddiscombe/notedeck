import { TooltipProvider } from "@notedeck/components/core/tooltip";
import { ReactFlowProvider } from "@xyflow/react";

import { Canvas } from "#/blocks/canvas/canvas";
import { Navigation } from "#/blocks/navigation/navigation";

import { CheckViewportProvider } from "./providers/check-viewport";

export const App = () => {
  return (
    <TooltipProvider>
      <ReactFlowProvider>
        <CheckViewportProvider>
          <Canvas />
          <Navigation />
        </CheckViewportProvider>
      </ReactFlowProvider>
    </TooltipProvider>
  );
};
