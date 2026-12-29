import { Card } from "@notedeck/components/core/card";

import { AddNote } from "./items/add-note";
import { DeleteAll } from "./items/delete-all";
import { SettingsPanel } from "./items/settings-panel";

export const Navigation = () => {
  return (
    <Card asChild>
      <nav className="absolute top-3 right-3 z-1000 flex items-center gap-1 rounded-full p-1 shadow *:animate-in *:slide-in-from-end-2 *:fade-in">
        <AddNote />
        <DeleteAll />
        <SettingsPanel />
      </nav>
    </Card>
  );
};
