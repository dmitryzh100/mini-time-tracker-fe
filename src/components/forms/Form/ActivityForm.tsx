"use client";

import { FC } from "react";
import { Trash2 } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Text } from "@/components/ui/typography";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ActivityFormItem, Project } from "@common/types";

export interface ActivityFormErrors {
  taskName?: string;
  projectId?: string;
  hours?: string;
  description?: string;
}

interface ActivityFormProps {
  index: number;
  activity: ActivityFormItem;
  projects: Project[];
  onUpdate: (activity: ActivityFormItem) => void;
  onRemove: () => void;
  canRemove: boolean;
  disabled?: boolean;
  errors?: ActivityFormErrors;
}

export const ActivityForm: FC<ActivityFormProps> = (props) => {
  const {
    index,
    activity,
    projects,
    onUpdate,
    onRemove,
    canRemove,
    disabled = false,
    errors,
  } = props;

  const handleChange = (field: keyof ActivityFormItem, value: string): void => {
    onUpdate({
      ...activity,
      [field]: value,
    });
  };

  return (
    <Card className="bg-muted/30">
      <CardHeader className="p-3 sm:p-4 pb-0 sm:pb-0">
        <header className="flex items-center justify-between">
          <Text variant="default" as="span" className="text-sm font-medium">
            Activity {index + 1}
          </Text>

          {canRemove && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onRemove}
              disabled={disabled}
              className="h-8 w-8 text-destructive hover:text-destructive"
              aria-label={`Remove activity ${index + 1}`}
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </Button>
          )}
        </header>
      </CardHeader>

      <CardContent className="p-3 sm:p-4 pt-3 sm:pt-3">
        <fieldset disabled={disabled} className="space-y-3 sm:space-y-4">
          <legend className="sr-only">Activity {index + 1} details</legend>

          <div className="grid gap-3 sm:gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`taskName-${activity.id}`}>Task Name</Label>

              <Input
                id={`taskName-${activity.id}`}
                value={activity.taskName}
                onChange={(e) => handleChange("taskName", e.target.value)}
                placeholder="Enter task name"
                aria-invalid={!!errors?.taskName}
                aria-describedby={errors?.taskName ? `taskName-error-${activity.id}` : undefined}
                className={errors?.taskName ? "border-destructive" : ""}
              />

              {errors?.taskName && (
                <Text variant="error" id={`taskName-error-${activity.id}`} role="alert" className="text-xs">
                  {errors.taskName}
                </Text>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor={`project-${activity.id}`}>Project</Label>

              <Select
                value={activity.projectId}
                onValueChange={(value) => handleChange("projectId", value)}
              >
                <SelectTrigger
                  id={`project-${activity.id}`}
                  aria-invalid={!!errors?.projectId}
                  aria-describedby={errors?.projectId ? `project-error-${activity.id}` : undefined}
                  className={errors?.projectId ? "border-destructive" : ""}
                >
                  <SelectValue placeholder="Select project" />
                </SelectTrigger>

                <SelectContent>
                  {projects.map((project) => (
                    <SelectItem key={project.id} value={project.id.toString()}>
                      {project.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {errors?.projectId && (
                <Text variant="error" id={`project-error-${activity.id}`} role="alert" className="text-xs">
                  {errors.projectId}
                </Text>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor={`hours-${activity.id}`}>Hours Spent</Label>

            <Input
              id={`hours-${activity.id}`}
              type="number"
              min="0.1"
              max="24"
              step="0.1"
              value={activity.hours}
              onChange={(e) => handleChange("hours", e.target.value)}
              placeholder="Enter hours"
              aria-invalid={!!errors?.hours}
              aria-describedby={errors?.hours ? `hours-error-${activity.id}` : undefined}
              className={errors?.hours ? "border-destructive" : ""}
            />

            {errors?.hours && (
              <Text variant="error" id={`hours-error-${activity.id}`} role="alert" className="text-xs">
                {errors.hours}
              </Text>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor={`description-${activity.id}`}>Description</Label>

            <Textarea
              id={`description-${activity.id}`}
              value={activity.description}
              onChange={(e) => handleChange("description", e.target.value)}
              placeholder="Describe your work"
              rows={3}
              aria-invalid={!!errors?.description}
              aria-describedby={errors?.description ? `description-error-${activity.id}` : undefined}
              className={errors?.description ? "border-destructive" : ""}
            />

            {errors?.description && (
              <Text variant="error" id={`description-error-${activity.id}`} role="alert" className="text-xs">
                {errors.description}
              </Text>
            )}
          </div>
        </fieldset>
      </CardContent>
    </Card>
  );
};
