"use client";

import { FC, useState } from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { toast } from "sonner";
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Text } from "@/components/ui/typography";
import { cn } from "@/lib/utils";
import { TimeEntry, TimeEntryUpdateDto, Project, ApiError } from "@common/types";

interface EditEntryDialogContentProps {
  entry: TimeEntry;
  projects: Project[];
  onSubmit: (id: number, data: TimeEntryUpdateDto) => Promise<void>;
  onClose: () => void;
}

export const EditEntryDialogContent: FC<EditEntryDialogContentProps> = (props) => {
  const { entry, projects, onSubmit, onClose } = props;

  const [date, setDate] = useState<Date>(new Date(entry.date));
  const [hours, setHours] = useState(entry.hours.toString());
  const [description, setDescription] = useState(entry.description);
  const [projectId, setProjectId] = useState(entry.projectId.toString());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!date) {
      newErrors.date = "Date is required";
    }

    const hoursNum = parseFloat(hours);

    if (!hours || isNaN(hoursNum)) {
      newErrors.hours = "Hours is required";
    } else if (hoursNum <= 0) {
      newErrors.hours = "Hours must be positive";
    } else if (hoursNum > 24) {
      newErrors.hours = "Hours cannot exceed 24";
    }

    if (!description.trim()) {
      newErrors.description = "Description is required";
    } else if (description.trim().length < 3) {
      newErrors.description = "Description must be at least 3 characters";
    }

    if (!projectId) {
      newErrors.projectId = "Project is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent): Promise<void> => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);

    try {
      const updateData: TimeEntryUpdateDto = {
        date: format(date, "yyyy-MM-dd"),
        hours: parseFloat(hours),
        description: description.trim(),
        projectId: parseInt(projectId, 10),
      };

      await onSubmit(entry.id, updateData);

      toast.success("Entry updated", {
        description: "The time entry has been updated successfully.",
      });

      onClose();
    } catch (err) {
      const apiError = err as ApiError;

      toast.error("Failed to update entry", {
        description: apiError.message || "An error occurred while updating the entry.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DialogContent className="max-w-md">
      <DialogHeader>
        <DialogTitle>Edit Time Entry</DialogTitle>
      </DialogHeader>

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <fieldset className="space-y-2" disabled={isSubmitting}>
          <Label htmlFor="edit-date">Date</Label>

          <Popover>
            <PopoverTrigger asChild>
              <Button
                id="edit-date"
                variant="outline"
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !date && "text-muted-foreground",
                  errors.date && "border-destructive"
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
                onSelect={(d) => d && setDate(d)}
                initialFocus
              />
            </PopoverContent>
          </Popover>

          {errors.date && (
            <Text variant="error" className="text-sm">
              {errors.date}
            </Text>
          )}
        </fieldset>

        <fieldset className="space-y-2" disabled={isSubmitting}>
          <Label htmlFor="edit-project">Project</Label>

          <Select value={projectId} onValueChange={setProjectId}>
            <SelectTrigger
              id="edit-project"
              className={cn(errors.projectId && "border-destructive")}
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
            <Text variant="error" className="text-sm">
              {errors.projectId}
            </Text>
          )}
        </fieldset>

        <fieldset className="space-y-2" disabled={isSubmitting}>
          <Label htmlFor="edit-hours">Hours</Label>

          <Input
            id="edit-hours"
            type="number"
            step="0.5"
            min="0.5"
            max="24"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
            className={cn(errors.hours && "border-destructive")}
            placeholder="Enter hours worked"
          />

          {errors.hours && (
            <Text variant="error" className="text-sm">
              {errors.hours}
            </Text>
          )}
        </fieldset>

        <fieldset className="space-y-2" disabled={isSubmitting}>
          <Label htmlFor="edit-description">Description</Label>

          <Textarea
            id="edit-description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className={cn(errors.description && "border-destructive")}
            placeholder="Describe the work done"
            rows={3}
          />

          {errors.description && (
            <Text variant="error" className="text-sm">
              {errors.description}
            </Text>
          )}
        </fieldset>

        <div className="flex gap-2 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={isSubmitting}
            className="flex-1"
          >
            Cancel
          </Button>

          <Button type="submit" disabled={isSubmitting} className="flex-1">
            {isSubmitting ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </DialogContent>
  );
};
