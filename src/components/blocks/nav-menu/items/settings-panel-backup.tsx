import { useLiveQuery } from "dexie-react-hooks";
import saveAs from "file-saver";
import { DownloadIcon, PackageCheckIcon, UploadIcon } from "lucide-react";
import { useMemo } from "react";
import { useFilePicker } from "use-file-picker";
import { FileSizeValidator } from "use-file-picker/validators";

import { Button } from "#components/elements/button";
import { Dialog, DialogContent, DialogOverlay } from "#components/elements/dialog";
import { Icon } from "#components/elements/icon";
import { Toolset } from "#components/elements/toolset";
import * as services from "#database/services";
import { type BackupObject, createBackup, restoreBackup, unpackBackup } from "#utilities/backup";

type BackupResult =
  | { status: "none" }
  | { status: "empty" }
  | { status: "error" }
  | { status: "ready"; data: BackupObject };

export const SettingsPanelBackup = ({ closeHostDialog }: { closeHostDialog: () => void }) => {
  const notes = useLiveQuery(() => services.notes.getAll());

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
      const data = unpackBackup(filesContent[0].content) as BackupObject;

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
      <p className="mb-4">
        Create a backup of your notes to restore them from later, or to transfer to a new device.
      </p>
      <Toolset axis="y">
        <Button
          icon={
            <Icon>
              <DownloadIcon />
            </Icon>
          }
          disabled={!notes?.length}
          onClick={handleDownloadBackup}
        >
          Download Backup
        </Button>
        <Button
          icon={
            <Icon>
              <UploadIcon />
            </Icon>
          }
          onClick={handleSelectBackupFile}
        >
          Restore Existing Backup
        </Button>
      </Toolset>
      {backupResult.status === "empty" && (
        <p className="mt-4 text-sm text-orange-500!">
          The selected backup file is empty. Please choose a different file.
        </p>
      )}
      {backupResult.status === "error" && (
        <p className="mt-4 text-sm text-red-500!">
          Sorry, something went wrong whilst reading the backup file. It may be corrupted.
        </p>
      )}

      {backupResult.status === "ready" && (
        <Dialog open onOpenChange={(open) => !open && clear()}>
          <DialogOverlay />
          <DialogContent align="center" title="Restore Backup File">
            <h2 className="mb-4 text-lg">Restore Notes from Backup</h2>
            <div className="mb-4 overflow-hidden rounded bg-base-100 px-2 py-1 font-mono text-xs text-ellipsis text-base-700 dark:bg-base-700 dark:text-base-200">
              <code>{filesContent[0].name}</code>
            </div>
            <p className="mb-2">
              The selected backup file contains {backupResult.data.content.notes.length} notes and
              was created on the{" "}
              {new Date(backupResult.data.timestamp).toLocaleDateString("en-gb", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
              .
            </p>
            <p className="mb-4">Restoring this backup will erase all existing notes.</p>
            <Toolset className="mt-8">
              <Button
                icon={
                  <Icon>
                    <PackageCheckIcon />
                  </Icon>
                }
                variant="solid"
                onClick={handleRestoreBackupFile}
              >
                Restore Notes
              </Button>
              <Button onClick={clear}>Cancel</Button>
            </Toolset>
          </DialogContent>
        </Dialog>
      )}
    </>
  );
};
