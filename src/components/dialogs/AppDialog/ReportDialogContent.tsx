"use client";

import { FC, useState } from "react";
import { toast } from "sonner";
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { TimeEntryCreateDto, Project, ApiError } from "@common/types";
import { Form } from "@/components/forms/Form";

interface ReportDialogContentProps {
  defaultDate?: string;
  projects: Project[];
  onSubmit: (entries: TimeEntryCreateDto[]) => Promise<void>;
  onClose: () => void;
}

export const ReportDialogContent: FC<ReportDialogContentProps> = (props) => {
  const { defaultDate, projects, onSubmit, onClose } = props;

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (entries: TimeEntryCreateDto[]): Promise<void> => {
    setIsSubmitting(true);

    try {
      await onSubmit(entries);

      toast.success("Report submitted", {
        description: `${entries.length} ${
          entries.length === 1 ? "activity" : "activities"
        } logged successfully.`,
      });
    } catch (err) {
      const apiError = err as ApiError;

      toast.error("Failed to submit report", {
        description:
          apiError.message ||
          "An error occurred while saving your report.",
      });

      throw err;
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>Add Report</DialogTitle>
      </DialogHeader>

      <Form
        formType="report"
        defaultDate={defaultDate}
        projects={projects}
        onSubmit={handleSubmit}
        onSuccess={onClose}
        isSubmitting={isSubmitting}
      />
    </DialogContent>
  );
};
