import { ReactFlowProvider } from "@xyflow/react";

import { Board } from "#/components/blocks/board";
import { NavMenu } from "#/components/blocks/nav-menu/nav-menu";

import { CheckViewportProvider } from "./providers/check-viewport";

export const App = () => {
  return (
    <ReactFlowProvider>
      <CheckViewportProvider>
        <Board />
        <NavMenu />
      </CheckViewportProvider>
    </ReactFlowProvider>
  );
};
