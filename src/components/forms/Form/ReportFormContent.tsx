"use client";

import { FC, useState, useCallback } from "react";
import { format } from "date-fns";
import { CalendarIcon, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Text } from "@/components/ui/typography";
import { cn } from "@/lib/utils";
import { ActivityFormItem, TimeEntryCreateDto, Project, ApiError } from "@common/types";
import { reportFormSchema } from "@common/schemas";
import { ActivityForm, ActivityFormErrors } from "./ActivityForm";

interface ReportFormContentProps {
  defaultDate?: string;
  projects: Project[];
  onSubmit: (entries: TimeEntryCreateDto[]) => Promise<void>;
  onSuccess?: () => void;
  isSubmitting?: boolean;
}

const createEmptyActivity = (): ActivityFormItem => {
  return {
    id: crypto.randomUUID(),
    taskName: "",
    projectId: "",
    hours: "",
    description: "",
  };
};

export const ReportFormContent: FC<ReportFormContentProps> = (props) => {
  const { defaultDate, projects, onSubmit, onSuccess, isSubmitting = false } = props;

  const [date, setDate] = useState<Date | undefined>(
    defaultDate ? new Date(defaultDate + "T00:00:00") : new Date()
  );
  const [activities, setActivities] = useState<ActivityFormItem[]>([
    createEmptyActivity(),
  ]);
  const [errors, setErrors] = useState<Record<string, ActivityFormErrors>>({});
  const [rootError, setRootError] = useState<string | null>(null);

  const resetForm = useCallback((): void => {
    setDate(defaultDate ? new Date(defaultDate + "T00:00:00") : new Date());
    setActivities([createEmptyActivity()]);
    setErrors({});
    setRootError(null);
  }, [defaultDate]);

  const handleAddActivity = (): void => {
    setActivities((prev) => [...prev, createEmptyActivity()]);
  };

  const handleUpdateActivity = (
    index: number,
    activity: ActivityFormItem
  ): void => {
    setActivities((prev) => {
      const updated = [...prev];
      updated[index] = activity;

      return updated;
    });

    if (errors[activity.id]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[activity.id];

        return updated;
      });
    }
  };

  const handleRemoveActivity = (index: number): void => {
    setActivities((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (): Promise<void> => {
    setErrors({});
    setRootError(null);

    const formData = {
      date: date ? format(date, "yyyy-MM-dd") : "",
      activities,
    };

    const result = reportFormSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: Record<string, ActivityFormErrors> = {};

      result.error.issues.forEach((err) => {
        if (
          err.path[0] === "activities" &&
          typeof err.path[1] === "number"
        ) {
          const activityIndex = err.path[1];
          const fieldName = err.path[2] as keyof ActivityFormErrors;
          const activityId = activities[activityIndex]?.id;

          if (activityId) {
            if (!fieldErrors[activityId]) {
              fieldErrors[activityId] = {};
            }

            fieldErrors[activityId][fieldName] = err.message;
          }
        } else if (
          err.path[0] === "activities" &&
          err.path.length === 1
        ) {
          setRootError(err.message);
        } else if (err.path[0] === "date") {
          setRootError("Please select a date");
        }
      });

      setErrors(fieldErrors);

      return;
    }

    try {
      const entries: TimeEntryCreateDto[] = activities.map((activity) => ({
        date: format(date!, "yyyy-MM-dd"),
        hours: parseFloat(activity.hours),
        description: `${activity.taskName}: ${activity.description}`,
        projectId: parseInt(activity.projectId, 10),
      }));

      await onSubmit(entries);
      resetForm();
      onSuccess?.();
    } catch (error) {
      const apiError = error as ApiError;
      setRootError(apiError.message || "An error occurred while saving your report.");
    }
  };

  const totalHours = activities.reduce(
    (sum, a) => sum + (parseFloat(a.hours) || 0),
    0
  );

  return (
    <form
      onSubmit={async (e) => {
        e.preventDefault();
        await handleSubmit();
      }}
      className="space-y-4"
      noValidate
    >
      <fieldset className="space-y-2" disabled={isSubmitting}>
        <Label htmlFor="report-date">Date</Label>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              id="report-date"
              variant="outline"
              className={cn(
                "w-full justify-start text-left font-normal",
                !date && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" aria-hidden="true" />
              {date ? format(date, "PPP") : "Pick a date"}
            </Button>
          </PopoverTrigger>

          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              initialFocus
            />
          </PopoverContent>
        </Popover>
      </fieldset>

      {rootError && (
        <Text variant="error" role="alert">
          {rootError}
        </Text>
      )}

      <section aria-label="Activities" className="space-y-3">
        {activities.map((activity, index) => (
          <ActivityForm
            key={activity.id}
            index={index}
            activity={activity}
            projects={projects}
            onUpdate={(updated) => handleUpdateActivity(index, updated)}
            onRemove={() => handleRemoveActivity(index)}
            canRemove={activities.length > 1}
            errors={errors[activity.id]}
            disabled={isSubmitting}
          />
        ))}
      </section>

      <Button
        type="button"
        variant="outline"
        onClick={handleAddActivity}
        className="w-full"
        disabled={isSubmitting}
      >
        <Plus className="h-4 w-4 mr-2" aria-hidden="true" />
        Add Activity
      </Button>

      <footer className="flex items-center justify-between pt-2 border-t">
        <Text variant="muted" as="span">
          Total Hours
        </Text>

        <output
          className={cn(
            "text-sm font-medium",
            totalHours > 24 && "text-destructive"
          )}
        >
          {totalHours.toFixed(1)}h {totalHours > 24 && "(exceeds 24h)"}
        </output>
      </footer>

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Submitting..." : "Submit Report"}
      </Button>
    </form>
  );
};
