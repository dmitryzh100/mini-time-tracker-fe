import { API_ENDPOINTS } from "@common/constants";
import { Project } from "@common/types";
import { BaseApi } from "./base.api";

class ProjectsService extends BaseApi {
  async getAll(): Promise<Project[]> {
    return this.get<Project[]>(API_ENDPOINTS.PROJECTS);
  }

  async getById(id: number): Promise<Project> {
    return this.get<Project>(`${API_ENDPOINTS.PROJECTS}/${id}`);
  }
}

export const projectsService = new ProjectsService();
