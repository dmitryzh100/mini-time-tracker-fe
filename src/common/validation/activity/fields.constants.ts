import { ActivityField } from "./activity.enums";

export const activityFieldNames: Record<ActivityField, string> = {
  [ActivityField.TaskName]: "Task name",
  [ActivityField.ProjectId]: "Project",
  [ActivityField.Hours]: "Hours",
  [ActivityField.Description]: "Description",
};
