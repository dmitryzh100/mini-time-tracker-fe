"use client";

import { FC } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Text } from "@/components/ui/typography";
import { EntryCardProps } from "./interfaces";

export const EntryCard: FC<EntryCardProps> = (props) => {
  const { entry, onEdit, onDelete, isDeleting = false } = props;

  return (
    <Card>
      <CardContent className="p-3">
        <article className="space-y-2">
          <header className="flex items-start justify-between gap-2">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <Text variant="default" as="span" className="font-medium text-sm truncate">
                  {entry.project.name}
                </Text>

                <output className="text-sm text-primary font-medium">
                  {entry.hours}h
                </output>
              </div>

              <Text variant="muted" as="p" className="mt-1 line-clamp-2">
                {entry.description}
              </Text>
            </div>

            <nav className="flex items-center gap-1 shrink-0" aria-label="Entry actions">
              <Button
                variant="ghost"
                size="icon"
                onClick={onEdit}
                className="h-8 w-8"
                disabled={isDeleting}
                aria-label={`Edit ${entry.project.name} entry`}
              >
                <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={onDelete}
                className="h-8 w-8 text-destructive hover:text-destructive"
                disabled={isDeleting}
                aria-label={`Delete ${entry.project.name} entry`}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </nav>
          </header>
        </article>
      </CardContent>
    </Card>
  );
};
