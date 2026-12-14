import { Surface } from "#/components/elements/core/surface";

import { NoteAdd } from "./items/note-add";
import { NoteDelete } from "./items/note-delete";
import { SettingsPanel } from "./items/settings-panel";

export const NavMenu = () => {
  return (
    <Surface
      shadow
      asChild
      className="absolute z-1000 flex items-center rounded-full *:animate-in *:slide-in-from-end-2 *:fade-in top-3 right-3 p-1"
    >
      <nav>
        <NoteAdd />
        <NoteDelete />
        <SettingsPanel />
      </nav>
    </Surface>
  );
};
