"use client";

import { FC, useState } from "react";
import { format } from "date-fns";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/typography";
import { ApiError } from "@common/types";
import { filterEntriesByProject, calculateFilteredTotalHours } from "@common/utils";
import { EntryCard } from "./EntryCard";
import { DayDetailsPopoverProps } from "./interfaces";

export const DayDetailsPopover: FC<DayDetailsPopoverProps> = (props) => {
  const {
    day,
    open,
    onOpenChange,
    selectedProjectId,
    onEditEntry,
    onDeleteEntry,
    onAddEntry,
  } = props;

  const [deletingId, setDeletingId] = useState<number | null>(null);

  if (!day) {
    return null;
  }

  const filteredEntries = filterEntriesByProject(day.entries, selectedProjectId);
  const totalHours = calculateFilteredTotalHours(day.entries, selectedProjectId);
  const formattedDate = format(day.date, "EEEE, MMMM d, yyyy");

  const handleDelete = async (id: number): Promise<void> => {
    setDeletingId(id);

    try {
      await onDeleteEntry(id);
      toast.success("Entry deleted", {
        description: "The time entry has been removed.",
      });

      if (filteredEntries.length === 1) {
        onOpenChange(false);
      }
    } catch (err) {
      const apiError = err as ApiError;
      toast.error("Failed to delete entry", {
        description: apiError.message || "An error occurred while deleting the entry.",
      });
    } finally {
      setDeletingId(null);
    }
  };

  const handleAddEntry = (): void => {
    onOpenChange(false);
    onAddEntry();
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle asChild>
            <time dateTime={day.dateString} className="text-lg font-semibold">
              {formattedDate}
            </time>
          </DialogTitle>

          <Text variant="muted" as="p">
            Total:{" "}
            <Text variant="default" as="span" className="font-medium">
              {totalHours}h
            </Text>
            {selectedProjectId && " (filtered)"}
          </Text>
        </DialogHeader>

        <section aria-label="Time entries" className="space-y-3 py-2">
          {!filteredEntries.length ? (
            <Text variant="muted" as="p" className="text-center py-4">
              No entries for this day
              {selectedProjectId && " with the selected project filter"}
            </Text>
          ) : (
            <ul className="space-y-3 list-none p-0">
              {filteredEntries.map((entry) => (
                <li key={entry.id}>
                  <EntryCard
                    entry={entry}
                    onEdit={() => onEditEntry(entry)}
                    onDelete={() => handleDelete(entry.id)}
                    isDeleting={deletingId === entry.id}
                  />
                </li>
              ))}
            </ul>
          )}
        </section>

        <footer>
          <Button onClick={handleAddEntry} className="w-full">
            <Plus className="h-4 w-4 mr-2" aria-hidden="true" />
            Add Entry
          </Button>
        </footer>
      </DialogContent>
    </Dialog>
  );
};
