import { Button } from "@notedeck/components/core/button";
import {
  Dialog,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@notedeck/components/core/dialog";
import { Link } from "@notedeck/components/core/link";
import { Tooltip, TooltipContent, TooltipTrigger } from "@notedeck/components/core/tooltip";
import { Typography } from "@notedeck/components/core/typography";
import { MenuIcon, XIcon } from "lucide-react";
import { useState } from "react";

import { SettingsPanelBackup } from "./settings-panel-backup";
import { SettingsPanelTheme } from "./settings-panel-theme";

export const SettingsPanel = () => {
  const [showDialog, setShowDialog] = useState(false);

  const handleCloseDialog = () => {
    setShowDialog(false);
  };

  return (
    <>
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <Tooltip>
          <TooltipTrigger asChild>
            <DialogTrigger asChild>
              <Button variant="ghost" icon={MenuIcon} aria-label="Open Settings" />
            </DialogTrigger>
          </TooltipTrigger>
          <TooltipContent align="end">Settings</TooltipContent>
        </Tooltip>
        <DialogPortal>
          <DialogOverlay />
          <DialogContent align="right" className="bg-ui-bg px-5 py-4.5">
            <div className="mb-6 flex items-center gap-3">
              <DialogTitle asChild>
                <Typography variant="h2">Settings</Typography>
              </DialogTitle>
              <Button
                variant="ghost"
                onClick={() => setShowDialog(false)}
                className="ml-auto rounded-full"
                aria-label="Close Settings Menu"
                icon={XIcon}
              />
            </div>
            <Typography className="mb-8">
              <Link href="https://github.com/abiddiscombe/notedeck" target="_blank">
                NoteDeck
              </Link>{" "}
              is a free sticky notes board that works offline. Your notes are saved in your browser
              and never leave your device.
            </Typography>
            <SettingsPanelTheme />
            <SettingsPanelBackup closeHostDialog={handleCloseDialog} />
          </DialogContent>
        </DialogPortal>
      </Dialog>
    </>
  );
};
