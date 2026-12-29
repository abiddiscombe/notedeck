import { Button } from "@notedeck/components/core/button";
import {
  Dialog,
  DialogContent,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
  DialogTrigger,
} from "@notedeck/components/core/dialog";
import { ToolGroup as Toolset } from "@notedeck/components/core/tool-group";
import { Tooltip, TooltipContent, TooltipTrigger } from "@notedeck/components/core/tooltip";
import { Typography } from "@notedeck/components/core/typography";
import { useLiveQuery } from "dexie-react-hooks";
import { TrashIcon } from "lucide-react";
import { useState } from "react";

import { canvasServices } from "#/data/services-canvas";

export const DeleteAll = () => {
  const [showModal, setShowModal] = useState(false);

  const hasNotes = useLiveQuery(canvasServices.note.populated);

  const handleDeleteNotes = async () => {
    await canvasServices.note.deleteAll();
    setShowModal(false);
  };

  return (
    <>
      <Dialog open={showModal} onOpenChange={setShowModal}>
        <Tooltip>
          <TooltipTrigger asChild>
            <DialogTrigger asChild>
              <Button
                variant="ghost"
                icon={TrashIcon}
                disabled={!hasNotes}
                aria-label="Clear Canvas"
              />
            </DialogTrigger>
          </TooltipTrigger>
          <TooltipContent align="end">Clear Canvas</TooltipContent>
        </Tooltip>
        <DialogPortal>
          <DialogOverlay onClick={() => setShowModal(false)} />
          <DialogContent align="center">
            <DialogTitle asChild>
              <Typography className="mb-2" variant="h2">
                Clear Canvas?
              </Typography>
            </DialogTitle>
            <Typography className="mb-6">
              Are you sure you wish to clear the canvas? This action cannot be undone.
            </Typography>
            <Toolset>
              <Button
                icon={TrashIcon}
                variant="primary"
                destructive
                onClick={() => handleDeleteNotes()}
              >
                Delete
              </Button>
              <Button variant="ghost" onClick={() => setShowModal(false)}>
                Cancel
              </Button>
            </Toolset>
          </DialogContent>
        </DialogPortal>
      </Dialog>
    </>
  );
};
