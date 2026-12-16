import { Surface } from "#/components/elements/core/surface";

import { AddNote } from "./items/add-note";
import { DeleteAll } from "./items/delete-all";
import { SettingsPanel } from "./items/settings-panel";

export const Navigation = () => {
  return (
    <Surface
      shadow
      asChild
      className="absolute z-1000 flex items-center rounded-full *:animate-in *:slide-in-from-end-2 *:fade-in top-3 right-3 p-1"
    >
      <nav>
        <AddNote />
        <DeleteAll />
        <SettingsPanel />
      </nav>
    </Surface>
  );
};
