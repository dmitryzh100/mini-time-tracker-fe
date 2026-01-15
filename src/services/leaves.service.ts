import { API_ENDPOINTS } from "@common/constants";
import { Leave, CreateLeaveDto, UpdateLeaveDto } from "@common/types";
import { BaseApi } from "./base.api";

type LeaveFormField = keyof CreateLeaveDto;

const LEAVE_FORM_FIELDS: LeaveFormField[] = ["type", "startDate", "endDate", "reason"];

const appendFieldsToFormData = <T extends object>(
  formData: FormData,
  data: T,
  fields: (keyof T)[]
): void => {
  fields.forEach((field) => {
    const value = data[field];

    if (value !== undefined && value !== null) {
      formData.append(String(field), String(value));
    }
  });
};

const appendFilesToFormData = (formData: FormData, files?: File[]): void => {
  if (files && files.length > 0) {
    files.forEach((file) => {
      formData.append("files", file);
    });
  }
};

class LeavesService extends BaseApi {
  async getAll(): Promise<Leave[]> {
    return this.get<Leave[]>(API_ENDPOINTS.LEAVES);
  }

  async getById(id: number): Promise<Leave> {
    return this.get<Leave>(`${API_ENDPOINTS.LEAVES}/${id}`);
  }

  async create(data: CreateLeaveDto, files?: File[]): Promise<Leave> {
    const formData = new FormData();

    appendFieldsToFormData(formData, data, LEAVE_FORM_FIELDS);
    appendFilesToFormData(formData, files);

    return this.postFormData<Leave>(API_ENDPOINTS.LEAVES, formData);
  }

  async update(id: number, data: UpdateLeaveDto, files?: File[]): Promise<Leave> {
    const formData = new FormData();

    appendFieldsToFormData(formData, data, LEAVE_FORM_FIELDS);
    appendFilesToFormData(formData, files);

    return this.patchFormData<Leave>(`${API_ENDPOINTS.LEAVES}/${id}`, formData);
  }

  async remove(id: number): Promise<void> {
    return this.delete(`${API_ENDPOINTS.LEAVES}/${id}`);
  }

  async addAttachments(id: number, files: File[]): Promise<Leave> {
    const formData = new FormData();

    appendFilesToFormData(formData, files);

    return this.postFormData<Leave>(`${API_ENDPOINTS.LEAVES}/${id}/attachments`, formData);
  }

  async removeAttachment(leaveId: number, attachmentId: number): Promise<void> {
    return this.delete(`${API_ENDPOINTS.LEAVES}/${leaveId}/attachments/${attachmentId}`);
  }

  getAttachmentUrl(leaveId: number, attachmentId: number): string {
    return `${this.baseUrl}${API_ENDPOINTS.LEAVES}/${leaveId}/attachments/${attachmentId}`;
  }
}

export const leavesService = new LeavesService();
