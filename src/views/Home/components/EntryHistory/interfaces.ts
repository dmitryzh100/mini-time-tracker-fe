import { GroupedEntry, TimeEntry } from "@common/types";

export interface EntryHistoryProps {
  groupedEntries: GroupedEntry[];
  grandTotal: number;
  onDeleteEntry?: (id: number) => Promise<void>;
  isLoading?: boolean;
}

export interface EntryRowProps {
  entry: TimeEntry;
  onDelete?: (id: number) => Promise<void>;
}

export interface DateGroupProps {
  group: GroupedEntry;
  onDeleteEntry?: (id: number) => Promise<void>;
}
