import { Button } from "@notedeck/components/core/button";
import {
  Dialog,
  DialogContent,
  DialogOverlay,
  DialogTitle,
  DialogTrigger,
} from "@notedeck/components/core/dialog";
import { Icon } from "@notedeck/components/core/icon";
import { KeyboardShortcut } from "@notedeck/components/core/keyboard-shortcut";
import { Tooltip, TooltipContent, TooltipTrigger } from "@notedeck/components/core/tooltip";
import { Typography } from "@notedeck/components/core/typography";
import { ExternalLinkIcon, MenuIcon, XIcon } from "lucide-react";
import { useState } from "react";
import { isMacOs } from "react-device-detect";

import { SettingsPanelBackup } from "./settings-panel-backup";
import { SettingsPanelTheme } from "./settings-panel-theme";

const label = "Settings";
const version = APP_VERSION;
const shortcutModifier = isMacOs ? "Cmd" : "Ctrl";

export const SettingsPanel = () => {
  const [showDialog, setShowDialog] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const handleCloseDialog = () => {
    setShowDialog(false);
  };

  return (
    <>
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <Tooltip>
          <TooltipTrigger asChild>
            <DialogTrigger asChild>
              <Button variant="ghost" icon={MenuIcon} aria-label={label} />
            </DialogTrigger>
          </TooltipTrigger>
          <TooltipContent align="end">{label}</TooltipContent>
        </Tooltip>
        <DialogOverlay />
        <DialogContent
          align="right"
          className="flex min-h-0 flex-col overflow-auto p-0"
          onScroll={(event) => setIsScrolled(event.currentTarget.scrollTop > 0)}
        >
          <div
            data-scrolled={isScrolled}
            className="sticky top-0 z-10 bg-ui-bg px-5 py-4.5 data-[scrolled=true]:shadow-md"
          >
            <div className="flex items-center gap-3">
              <DialogTitle asChild>
                <Typography variant="h2">{label}</Typography>
              </DialogTitle>
              <Button
                variant="ghost"
                onClick={() => setShowDialog(false)}
                className="ml-auto rounded-full"
                aria-label="Close Settings Menu"
                icon={XIcon}
              />
            </div>
          </div>
          <div className="border-b border-b-ui-bd px-5 pt-1.5 pb-4.5">
            <Typography className="mb-8">
              NoteDeck is a "sticky notes" board for jotting down important things. Notes are stored
              locally in your browser and never leave your device <span aria-hidden>:)</span>
            </Typography>
            <SettingsPanelTheme />
          </div>
          <section className="border-b border-b-ui-bd px-5 py-4.5">
            <Typography variant="h3" className="mb-2">
              Backup & Restore
            </Typography>
            <Typography className="mb-4">
              Create a backup of your notes to restore them from later, or to transfer to a new
              device.
            </Typography>
            <SettingsPanelBackup closeHostDialog={handleCloseDialog} />
          </section>
          <section className="grow border-b border-b-ui-bd px-5 py-4.5">
            <Typography variant="h3" className="mb-2">
              Composition Tips
            </Typography>
            <Typography className="mb-3">
              Drag a note's top bar to move it around the canvas, and use Ghost Mode to hide the
              background.
            </Typography>
            <Typography>
              Format text with your keyboard: <KeyboardShortcut chars={[shortcutModifier, "B"]} />{" "}
              for bold, <KeyboardShortcut chars={[shortcutModifier, "I"]} /> for italic, and{" "}
              <KeyboardShortcut chars={[shortcutModifier, "U"]} /> for underline.
            </Typography>
          </section>
          <section className="flex items-center justify-between gap-2 px-5 py-4.5">
            <Typography variant="muted">NoteDeck v{version}</Typography>
            <Button asChild size="sm">
              <a href="https://github.com/abiddiscombe/notedeck" target="_blank" rel="noreferrer">
                View Source
                <Icon size="sm">
                  <ExternalLinkIcon />
                </Icon>
              </a>
            </Button>
          </section>
        </DialogContent>
      </Dialog>
    </>
  );
};
