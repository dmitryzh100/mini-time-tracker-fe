import { CalendarDay, TimeEntry } from "@common/types";

export interface DayDetailsPopoverProps {
  day: CalendarDay | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selectedProjectId: number | null;
  onEditEntry: (entry: TimeEntry) => void;
  onDeleteEntry: (id: number) => Promise<void>;
  onAddEntry: () => void;
}

export interface EntryCardProps {
  entry: TimeEntry;
  onEdit: () => void;
  onDelete: () => void;
  isDeleting?: boolean;
}
