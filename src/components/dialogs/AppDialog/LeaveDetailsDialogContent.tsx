"use client";

import { FC, useState } from "react";
import { format } from "date-fns";
import { AlertTriangle, Calendar, FileText } from "lucide-react";
import { toast } from "sonner";
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/typography";
import { Leave, LeaveType, ApiError } from "@common/types";

interface LeaveDetailsDialogContentProps {
  leave: Leave;
  onCancel: (id: number) => Promise<void>;
  onClose: () => void;
}

export const LeaveDetailsDialogContent: FC<LeaveDetailsDialogContentProps> = (props) => {
  const { leave, onCancel, onClose } = props;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const leaveTypeLabel = leave.type === LeaveType.SICK_LEAVE ? "Sick Leave" : "Day Off";
  const startDate = format(new Date(leave.startDate), "PPP");
  const endDate = format(new Date(leave.endDate), "PPP");
  const isSingleDay = leave.startDate === leave.endDate;

  const handleCancelLeave = async (): Promise<void> => {
    setIsSubmitting(true);

    try {
      await onCancel(leave.id);

      toast.success("Leave cancelled", {
        description: `Your ${leaveTypeLabel.toLowerCase()} has been cancelled.`,
      });

      onClose();
    } catch (err) {
      const apiError = err as ApiError;

      toast.error("Failed to cancel leave", {
        description: apiError.message || "An error occurred while cancelling the leave.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <DialogContent className="max-w-md">
      <DialogHeader>
        <DialogTitle>{leaveTypeLabel}</DialogTitle>
        <DialogDescription>
          {isSingleDay ? startDate : `${startDate} - ${endDate}`}
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-4 py-2">
        <div className="flex items-start gap-3">
          <Calendar className="h-5 w-5 text-muted-foreground mt-0.5" />
          <div>
            <Text className="font-medium">Date</Text>
            <Text variant="muted">
              {isSingleDay ? startDate : `${startDate} to ${endDate}`}
            </Text>
          </div>
        </div>

        {leave.reason && (
          <div className="flex items-start gap-3">
            <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <Text className="font-medium">Reason</Text>
              <Text variant="muted">{leave.reason}</Text>
            </div>
          </div>
        )}

        {leave.attachments.length > 0 && (
          <div className="flex items-start gap-3">
            <FileText className="h-5 w-5 text-muted-foreground mt-0.5" />
            <div>
              <Text className="font-medium">Attachments</Text>
              <Text variant="muted">{leave.attachments.length} file(s)</Text>
            </div>
          </div>
        )}
      </div>

      {!showConfirm ? (
        <div className="flex gap-2 pt-2">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="flex-1"
          >
            Close
          </Button>

          <Button
            type="button"
            variant="destructive"
            onClick={() => setShowConfirm(true)}
            className="flex-1"
          >
            Cancel Leave
          </Button>
        </div>
      ) : (
        <div className="space-y-3 pt-2">
          <div className="flex items-center gap-2 p-3 bg-destructive/10 rounded-md">
            <AlertTriangle className="h-5 w-5 text-destructive" />
            <Text className="text-sm">
              Are you sure you want to cancel this {leaveTypeLabel.toLowerCase()}?
            </Text>
          </div>

          <div className="flex gap-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => setShowConfirm(false)}
              disabled={isSubmitting}
              className="flex-1"
            >
              No, Keep It
            </Button>

            <Button
              type="button"
              variant="destructive"
              onClick={handleCancelLeave}
              disabled={isSubmitting}
              className="flex-1"
            >
              {isSubmitting ? "Cancelling..." : "Yes, Cancel"}
            </Button>
          </div>
        </div>
      )}
    </DialogContent>
  );
};
