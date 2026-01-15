"use client";

import { FC } from "react";
import { formatDate, formatHours } from "@common/utils";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Heading } from "@/components/ui/typography";
import { Badge } from "@/components/ui/badge";
import { EntryRow } from "./EntryRow";
import { DateGroupProps } from "./interfaces";

export const DateGroup: FC<DateGroupProps> = (props) => {
  const { group, onDeleteEntry } = props;

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between py-3 px-4 bg-muted/50">
        <Heading level="h4" as="h3">
          {formatDate(group.date)}
        </Heading>

        <Badge variant="default">
          {formatHours(group.totalHours)}h total
        </Badge>
      </CardHeader>

      <CardContent className="p-3 space-y-2">
        {group.entries.map((entry) => (
          <EntryRow key={entry.id} entry={entry} onDelete={onDeleteEntry} />
        ))}
      </CardContent>
    </Card>
  );
};
