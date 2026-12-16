import { useLiveQuery } from "dexie-react-hooks";
import { TrashIcon } from "lucide-react";
import { useState } from "react";

import { Button } from "#/components/elements/button";
import { Dialog, DialogContent, DialogOverlay } from "#/components/elements/dialog";
import { Icon } from "#/components/elements/icon";
import { Toolset } from "#/components/elements/toolset";
import { Tooltip, TooltipContent, TooltipTrigger } from "#/components/elements/tooltip";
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
      <Tooltip>
        <TooltipTrigger>
          <Button
            icon={
              <Icon>
                <TrashIcon />
              </Icon>
            }
            variant="ghost"
            aria-label="Delete All Notes"
            className="rounded-full"
            disabled={!hasNotes}
            onClick={() => setShowModal(true)}
          />
        </TooltipTrigger>
        <TooltipContent align="end">Clear Canvas</TooltipContent>
      </Tooltip>
      <Dialog open={showModal}>
        <DialogOverlay onClick={() => setShowModal(false)} />
        <DialogContent align="center" title="Confirm Notes Deletion">
          <h2 className="mb-4 text-lg">Clear Canvas?</h2>
          <p>Are you sure you wish to clear the canvas? This action cannot be undone.</p>
          <Toolset className="mt-8">
            <Button
              icon={
                <Icon>
                  <TrashIcon />
                </Icon>
              }
              variant="destructive"
              onClick={() => handleDeleteNotes()}
            >
              Delete
            </Button>
            <Button onClick={() => setShowModal(false)}>Cancel</Button>
          </Toolset>
        </DialogContent>
      </Dialog>
    </>
  );
};
