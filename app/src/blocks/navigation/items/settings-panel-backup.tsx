import { Button } from "@notedeck/components/core/button";
import {
  Dialog,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@notedeck/components/core/dialog";
import { ToolGroup } from "@notedeck/components/core/tool-group";
import { Typography } from "@notedeck/components/core/typography";
import { useLiveQuery } from "dexie-react-hooks";
import saveAs from "file-saver";
import { DownloadIcon, PackageCheckIcon, RotateCcwClockIcon } from "lucide-react";
import { useMemo } from "react";
import { useFilePicker } from "use-file-picker";
import { FileSizeValidator } from "use-file-picker/validators";

import { canvasServices } from "#/data/services-canvas";
import { type BackupObject, createBackup, restoreBackup, unpackBackup } from "#/utilities/backup";

type BackupResult =
  | { status: "none" }
  | { status: "empty" }
  | { status: "error" }
  | { status: "ready"; data: BackupObject };

export const SettingsPanelBackup = ({ closeHostDialog }: { closeHostDialog: () => void }) => {
  const notes = useLiveQuery(() => canvasServices.note.list());

  const { clear, openFilePicker, filesContent } = useFilePicker({
    multiple: false,
    accept: ".json",
    validators: [new FileSizeValidator({ maxFileSize: 1000000 })],
  });

  const backupResult = useMemo<BackupResult>(() => {
    if (!filesContent.length) {
      return { status: "none" };
    }

    try {
      const data = unpackBackup(filesContent[0].content);

      if (!data.content.notes.length) {
        return { status: "empty" };
      }

      return { status: "ready", data };
    } catch {
      return { status: "error" };
    }
  }, [filesContent]);

  const handleDownloadBackup = async () => {
    const date = new Date();
    const YYYY = date.getFullYear();
    const MM = ("0" + (date.getMonth() + 1)).slice(-2);
    const DD = ("0" + date.getDate()).slice(-2);
    const hh = ("0" + date.getHours()).slice(-2);
    const mm = ("0" + date.getMinutes()).slice(-2);

    const fileName = `notedeck--${YYYY}-${MM}-${DD}-${hh}-${mm}.json`;

    saveAs(await createBackup(), fileName);
  };

  const handleSelectBackupFile = () => {
    clear();
    openFilePicker();
  };

  const handleRestoreBackupFile = async () => {
    if (backupResult.status !== "ready") {
      return;
    }

    await restoreBackup(backupResult.data);

    /**
     * Adding a slight delay to the process
     * cleanup and dialog close gives nicer UX.
     */

    setTimeout(() => {
      clear();
      closeHostDialog();
    }, 200);
  };

  return (
    <>
      <Typography variant="h3" className="mb-2">
        Backup & Restore
      </Typography>
      <Typography className="mb-4">
        Create a backup of your notes to restore them from later, or to transfer to a new device.
      </Typography>
      <ToolGroup axis="y">
        <Button
          icon={DownloadIcon}
          width="full"
          disabled={!notes?.length}
          onClick={handleDownloadBackup}
        >
          New Backup
        </Button>
        <Button icon={RotateCcwClockIcon} width="full" onClick={handleSelectBackupFile}>
          Restore Existing
        </Button>
      </ToolGroup>
      {backupResult.status === "empty" && (
        <Typography className="mt-4 text-sm text-orange-500">
          The selected backup file is empty. Please choose a different file.
        </Typography>
      )}
      {backupResult.status === "error" && (
        <Typography className="mt-4 text-sm text-ui-destructive-fg">
          Sorry, something went wrong whilst reading the backup file. It may be corrupted.
        </Typography>
      )}

      {backupResult.status === "ready" && (
        <Dialog open onOpenChange={(open) => !open && clear()}>
          <DialogPortal>
            <DialogOverlay />
            <DialogContent align="center" className="min-w-lg">
              <DialogTitle asChild>
                <Typography variant="h2" className="mb-4">
                  Confirm Restore
                </Typography>
              </DialogTitle>
              <div className="dark:text-base-200 mb-4 overflow-hidden rounded bg-ui-base-100 px-4 py-2 font-mono text-xs text-ellipsis text-ui-fg">
                {filesContent[0].name}
              </div>
              <Typography>
                The provided backup file contains {backupResult.data.content.notes.length} note
                {backupResult.data.content.notes.length === 1 ? "" : "s"}.
              </Typography>
              <Typography className="mb-6">
                Restoring this backup will erase all existing notes.
              </Typography>
              <ToolGroup>
                <Button icon={PackageCheckIcon} variant="primary" onClick={handleRestoreBackupFile}>
                  Restore Notes
                </Button>
                <Button onClick={clear}>Cancel</Button>
              </ToolGroup>
            </DialogContent>
          </DialogPortal>
        </Dialog>
      )}
    </>
  );
};
