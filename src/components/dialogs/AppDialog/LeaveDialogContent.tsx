"use client";

import { FC, useState, useCallback, useRef } from "react";
import { format } from "date-fns";
import { CalendarIcon, Upload, X, FileText } from "lucide-react";
import { toast } from "sonner";
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Text } from "@/components/ui/typography";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { cn } from "@/lib/utils";
import { LeaveType, CreateLeaveDto, ApiError } from "@common/types";
import { createLeaveSchema } from "@common/schemas";
import { MAX_FILE_SIZE } from "@common/validation";

const ALLOWED_FILE_TYPES = [
  "image/jpeg",
  "image/png",
  "image/gif",
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

const MAX_FILES = 5;

interface LeaveDialogContentProps {
  leaveType: LeaveType;
  onSubmit: (data: CreateLeaveDto, files?: File[]) => Promise<void>;
  onClose: () => void;
}

export const LeaveDialogContent: FC<LeaveDialogContentProps> = (props) => {
  const { leaveType, onSubmit, onClose } = props;

  const [startDate, setStartDate] = useState<Date | undefined>(new Date());
  const [endDate, setEndDate] = useState<Date | undefined>(new Date());
  const [reason, setReason] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement>(null);

  const isSickLeave = leaveType === LeaveType.SICK_LEAVE;
  const title = isSickLeave ? "Add Sick Leave" : "Add Day Off";

  const resetForm = useCallback((): void => {
    setStartDate(new Date());
    setEndDate(new Date());
    setReason("");
    setFiles([]);
    setErrors({});
  }, []);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>): void => {
    const selectedFiles = Array.from(event.target.files || []);

    const validFiles: File[] = [];
    const errorMessages: string[] = [];

    selectedFiles.forEach((file) => {
      if (!ALLOWED_FILE_TYPES.includes(file.type)) {
        errorMessages.push(`${file.name}: Invalid file type`);

        return;
      }

      if (file.size > MAX_FILE_SIZE) {
        errorMessages.push(`${file.name}: File too large (max 10MB)`);

        return;
      }

      validFiles.push(file);
    });

    if (files.length + validFiles.length > MAX_FILES) {
      toast.error("Too many files", {
        description: `Maximum ${MAX_FILES} files allowed`,
      });

      return;
    }

    if (errorMessages.length) {
      toast.error("Some files were rejected", {
        description: errorMessages.join(", "),
      });
    }

    setFiles((prev) => [...prev, ...validFiles]);

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleRemoveFile = (index: number): void => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (): Promise<void> => {
    setErrors({});

    const formData = {
      type: leaveType,
      startDate: startDate ? format(startDate, "yyyy-MM-dd") : "",
      endDate: endDate ? format(endDate, "yyyy-MM-dd") : "",
      reason: reason || undefined,
    };

    const result = createLeaveSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};

      result.error.issues.forEach((err) => {
        const field = err.path[0] as string;
        fieldErrors[field] = err.message;
      });

      setErrors(fieldErrors);

      return;
    }

    if (isSickLeave && !files.length) {
      setErrors({ files: "At least one document is required for sick leave" });

      return;
    }

    setIsSubmitting(true);

    try {
      await onSubmit(
        {
          type: leaveType,
          startDate: format(startDate!, "yyyy-MM-dd"),
          endDate: format(endDate!, "yyyy-MM-dd"),
          reason: reason || undefined,
        },
        files.length ? files : undefined
      );

      toast.success(`${isSickLeave ? "Sick leave" : "Day off"} added`, {
        description: `Your ${isSickLeave ? "sick leave" : "day off"} has been recorded.`,
      });

      resetForm();
      onClose();
    } catch (err) {
      const apiError = err as ApiError;
      toast.error("Failed to add leave", {
        description: apiError.message || "An error occurred while saving.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes < 1024) {
      return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  };

  return (
    <DialogContent className="max-w-md max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>{title}</DialogTitle>

        <DialogDescription>
          {isSickLeave
            ? "Add a sick leave request. A supporting document is required."
            : "Add a day off request."}
        </DialogDescription>
      </DialogHeader>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSubmit();
        }}
        className="space-y-4 py-4"
      >
        <fieldset disabled={isSubmitting} className="space-y-4">
          <legend className="sr-only">Leave details</legend>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor="start-date">Start Date</Label>

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    id="start-date"
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !startDate && "text-muted-foreground",
                      errors.startDate && "border-destructive"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" aria-hidden="true" />
                    {startDate ? format(startDate, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>

                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={startDate}
                    onSelect={setStartDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>

              {errors.startDate && (
                <Text variant="error" role="alert" className="text-xs">
                  {errors.startDate}
                </Text>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="end-date">End Date</Label>

              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    id="end-date"
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !endDate && "text-muted-foreground",
                      errors.endDate && "border-destructive"
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" aria-hidden="true" />
                    {endDate ? format(endDate, "PPP") : "Pick a date"}
                  </Button>
                </PopoverTrigger>

                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={endDate}
                    onSelect={setEndDate}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>

              {errors.endDate && (
                <Text variant="error" role="alert" className="text-xs">
                  {errors.endDate}
                </Text>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="reason">Reason (optional)</Label>

            <Textarea
              id="reason"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder={isSickLeave ? "e.g., Medical appointment" : "e.g., Personal day"}
              rows={3}
              aria-invalid={!!errors.reason}
              className={errors.reason ? "border-destructive" : ""}
            />

            {errors.reason && (
              <Text variant="error" role="alert" className="text-xs">
                {errors.reason}
              </Text>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="file-upload">
              Supporting Documents
              {isSickLeave && <span className="text-destructive ml-1">*</span>}
            </Label>

            <div
              className={cn(
                "border-2 border-dashed rounded-lg p-4 text-center",
                errors.files ? "border-destructive" : "border-border"
              )}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept={ALLOWED_FILE_TYPES.join(",")}
                onChange={handleFileSelect}
                className="hidden"
                id="file-upload"
                aria-describedby="file-upload-hint"
              />

              <label
                htmlFor="file-upload"
                className="cursor-pointer flex flex-col items-center gap-2"
              >
                <Upload className="h-8 w-8 text-muted-foreground" aria-hidden="true" />

                <Text variant="muted" as="span">
                  Click to upload or drag and drop
                </Text>

                <Text variant="muted" as="span" id="file-upload-hint" className="text-xs">
                  PDF, Word, or images (max 10MB, up to {MAX_FILES} files)
                </Text>
              </label>
            </div>

            {errors.files && (
              <Text variant="error" role="alert" className="text-xs">
                {errors.files}
              </Text>
            )}

            {!!files.length && (
              <ul className="space-y-2 mt-2 list-none p-0" aria-label="Uploaded files">
                {files.map((file, index) => (
                  <li
                    key={`${file.name}-${index}`}
                    className="flex items-center gap-2 p-2 bg-muted rounded-lg"
                  >
                    <FileText className="h-4 w-4 text-muted-foreground shrink-0" aria-hidden="true" />

                    <div className="flex-1 min-w-0">
                      <Text variant="default" as="p" className="text-sm truncate">
                        {file.name}
                      </Text>

                      <Text variant="muted" as="p" className="text-xs">
                        {formatFileSize(file.size)}
                      </Text>
                    </div>

                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      onClick={() => handleRemoveFile(index)}
                      className="h-8 w-8 shrink-0"
                      aria-label={`Remove ${file.name}`}
                    >
                      <X className="h-4 w-4" aria-hidden="true" />
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </fieldset>
      </form>

      <DialogFooter>
        <Button
          variant="outline"
          onClick={onClose}
          disabled={isSubmitting}
        >
          Cancel
        </Button>

        <Button onClick={handleSubmit} disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit"}
        </Button>
      </DialogFooter>
    </DialogContent>
  );
};
