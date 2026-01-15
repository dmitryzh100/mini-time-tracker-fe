export interface Project {
  id: number;
  name: string;
  createdAt: string;
  updatedAt: string;
}

export interface TimeEntry {
  id: number;
  date: string;
  hours: number;
  description: string;
  projectId: number;
  project: Pick<Project, "id" | "name">;
  createdAt: string;
  updatedAt: string;
}

export interface TimeEntryCreateDto {
  date: string;
  hours: number;
  description: string;
  projectId: number;
}

export interface TimeEntryUpdateDto {
  date?: string;
  hours?: number;
  description?: string;
  projectId?: number;
}

export interface GroupedEntry {
  date: string;
  totalHours: number;
  entries: TimeEntry[];
}

export interface GroupedEntriesResponse {
  groupedEntries: GroupedEntry[];
  grandTotal: number;
}
