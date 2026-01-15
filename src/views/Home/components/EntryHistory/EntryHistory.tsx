"use client";

import { FC } from "react";
import { Loader2, Clock } from "lucide-react";
import { formatHours } from "@common/utils";
import { Heading, Text } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { DateGroup } from "./DateGroup";
import { EntryHistoryProps } from "./interfaces";

export const EntryHistory: FC<EntryHistoryProps> = (props) => {
  const { groupedEntries, grandTotal, onDeleteEntry, isLoading = false } = props;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-12" role="status" aria-label="Loading entries">
        <div className="flex items-center gap-2 text-muted-foreground">
          <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />

          <Text variant="muted" as="span">Loading entries...</Text>
        </div>
      </div>
    );
  }

  if (!groupedEntries.length) {
    return (
      <section className="text-center py-12" aria-label="No entries">
        <Clock
          className="h-12 w-12 mx-auto text-muted-foreground/50 mb-4"
          aria-hidden="true"
        />

        <Text variant="muted" as="p">No time entries yet.</Text>

        <Text variant="muted" as="p" className="mt-1 text-xs">
          Start by adding your first entry above.
        </Text>
      </section>
    );
  }

  return (
    <section className="space-y-4" aria-label="Entry history">
      <header className="flex items-center justify-between">
        <Heading level="h3" as="h2">Entry History</Heading>

        <Badge variant="outline" className="text-green-700 border-green-200 bg-green-50">
          Grand Total: {formatHours(grandTotal)}h
        </Badge>
      </header>

      <div className="space-y-4">
        {groupedEntries.map((group) => (
          <DateGroup key={group.date} group={group} onDeleteEntry={onDeleteEntry} />
        ))}
      </div>
    </section>
  );
};
