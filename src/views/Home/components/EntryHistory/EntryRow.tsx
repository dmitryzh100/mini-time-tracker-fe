"use client";

import { FC } from "react";
import { Trash2 } from "lucide-react";
import { formatHours } from "@common/utils";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { EntryRowProps } from "./interfaces";

export const EntryRow: FC<EntryRowProps> = (props) => {
  const { entry, onDelete } = props;

  const handleDelete = async (): Promise<void> => {
    if (onDelete && confirm("Are you sure you want to delete this entry?")) {
      await onDelete(entry.id);
    }
  };

  return (
    <article className="flex items-start gap-4 p-3 bg-muted/50 rounded-md hover:bg-muted transition-colors">
      <div className="flex-1 min-w-0">
        <header className="flex items-center gap-2 mb-1">
          <Text variant="default" as="span" className="font-medium">
            {entry.project.name}
          </Text>

          <Text variant="muted" as="span">|</Text>

          <Badge variant="secondary">
            {formatHours(entry.hours)}h
          </Badge>
        </header>

        <Text variant="muted" as="p" className="break-words">
          {entry.description}
        </Text>
      </div>

      {onDelete && (
        <Button
          variant="ghost"
          size="icon"
          onClick={handleDelete}
          className="flex-shrink-0 text-muted-foreground hover:text-destructive"
          aria-label={`Delete entry: ${entry.description}`}
        >
          <Trash2 className="h-5 w-5" aria-hidden="true" />
        </Button>
      )}
    </article>
  );
};
