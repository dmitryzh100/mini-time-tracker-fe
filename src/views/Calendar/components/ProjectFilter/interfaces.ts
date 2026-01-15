import { Project } from "@common/types";

export interface ProjectFilterProps {
  projects: Project[];
  selectedProjectId: number | null;
  onSelectProject: (projectId: number | null) => void;
  isLoading?: boolean;
}
