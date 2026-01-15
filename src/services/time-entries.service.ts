import { API_ENDPOINTS } from "@common/constants";
import {
  TimeEntry,
  TimeEntryCreateDto,
  TimeEntryUpdateDto,
  GroupedEntriesResponse,
} from "@common/types";
import { BaseApi } from "./base.api";

class TimeEntriesService extends BaseApi {
  async getGrouped(): Promise<GroupedEntriesResponse> {
    return this.get<GroupedEntriesResponse>(API_ENDPOINTS.TIME_ENTRIES);
  }

  async getAll(): Promise<TimeEntry[]> {
    return this.get<TimeEntry[]>(API_ENDPOINTS.TIME_ENTRIES_ALL);
  }

  async getById(id: number): Promise<TimeEntry> {
    return this.get<TimeEntry>(`${API_ENDPOINTS.TIME_ENTRIES}/${id}`);
  }

  async create(data: TimeEntryCreateDto): Promise<TimeEntry> {
    return this.post<TimeEntry>(API_ENDPOINTS.TIME_ENTRIES, data);
  }

  async update(id: number, data: TimeEntryUpdateDto): Promise<TimeEntry> {
    return this.patch<TimeEntry>(`${API_ENDPOINTS.TIME_ENTRIES}/${id}`, data);
  }

  async remove(id: number): Promise<void> {
    return this.delete<void>(`${API_ENDPOINTS.TIME_ENTRIES}/${id}`);
  }
}

export const timeEntriesService = new TimeEntriesService();
