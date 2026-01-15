"use client";

import { FC } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ApiError, Project, TimeEntryCreateDto } from "@common/types";
import { timeEntryFormSchema, TimeEntryFormValues } from "@common/schemas";
import { getTodayDate } from "@common/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Text } from "@/components/ui/typography";
import { Alert, AlertDescription } from "@/components/ui/alert";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface TimeEntryFormContentProps {
  projects: Project[];
  onSubmit: (entry: TimeEntryCreateDto) => Promise<void>;
  isSubmitting?: boolean;
}

export const TimeEntryFormContent: FC<TimeEntryFormContentProps> = (props) => {
  const { projects, onSubmit, isSubmitting = false } = props;

  const {
    register,
    handleSubmit,
    reset,
    setError,
    setValue,
    watch,
    formState: { errors },
  } = useForm<TimeEntryFormValues>({
    resolver: zodResolver(timeEntryFormSchema),
    defaultValues: {
      date: getTodayDate(),
      projectId: "",
      hours: "",
      description: "",
    },
  });

  const projectId = watch("projectId");

  const onFormSubmit = async (data: TimeEntryFormValues): Promise<void> => {
    try {
      await onSubmit({
        date: data.date,
        projectId: parseInt(data.projectId, 10),
        hours: parseFloat(data.hours),
        description: data.description.trim(),
      });

      reset({
        date: getTodayDate(),
        projectId: "",
        hours: "",
        description: "",
      });
    } catch (error) {
      const apiError = error as ApiError;

      if (apiError.errors && apiError.errors.length) {
        apiError.errors.forEach((validationError) => {
          const field = validationError.field as keyof TimeEntryFormValues;

          if (["date", "projectId", "hours", "description"].includes(field)) {
            setError(field, { message: validationError.message });
          }
        });
      } else {
        setError("root", { message: apiError.message });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-4" noValidate>
      <fieldset disabled={isSubmitting} className="space-y-4">
        <legend className="sr-only">Time entry details</legend>

        <div className="space-y-2">
          <Label htmlFor="date">Date</Label>

          <Input
            type="date"
            id="date"
            {...register("date")}
            aria-invalid={!!errors.date}
            aria-describedby={errors.date ? "date-error" : undefined}
          />

          {errors.date && (
            <Text variant="error" id="date-error" role="alert">
              {errors.date.message}
            </Text>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="project">Project</Label>

          <Select
            value={projectId}
            onValueChange={(value) => setValue("projectId", value)}
          >
            <SelectTrigger
              id="project"
              aria-invalid={!!errors.projectId}
              aria-describedby={errors.projectId ? "project-error" : undefined}
            >
              <SelectValue placeholder="Select a project" />
            </SelectTrigger>

            <SelectContent>
              {projects.map((project) => (
                <SelectItem key={project.id} value={project.id.toString()}>
                  {project.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {errors.projectId && (
            <Text variant="error" id="project-error" role="alert">
              {errors.projectId.message}
            </Text>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="hours">Hours</Label>

          <Input
            type="number"
            id="hours"
            {...register("hours")}
            min="0.1"
            max="24"
            step="0.1"
            placeholder="Enter hours worked"
            aria-invalid={!!errors.hours}
            aria-describedby={errors.hours ? "hours-error" : undefined}
          />

          {errors.hours && (
            <Text variant="error" id="hours-error" role="alert">
              {errors.hours.message}
            </Text>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="description">Work Description</Label>

          <Textarea
            id="description"
            {...register("description")}
            rows={4}
            placeholder="Describe the work done..."
            aria-invalid={!!errors.description}
            aria-describedby={errors.description ? "description-error" : undefined}
          />

          {errors.description && (
            <Text variant="error" id="description-error" role="alert">
              {errors.description.message}
            </Text>
          )}
        </div>
      </fieldset>

      {errors.root && (
        <Alert variant="destructive" aria-live="polite">
          <AlertDescription>{errors.root.message}</AlertDescription>
        </Alert>
      )}

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Saving..." : "Save"}
      </Button>
    </form>
  );
};
