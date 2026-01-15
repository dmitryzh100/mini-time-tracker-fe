"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";
import { TimeEntryCreateDto } from "@common/types";
import { Form } from "@/components/forms";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Heading, Text } from "@/components/ui/typography";
import { EntryHistory } from "./components";
import { useProjects, useTimeEntries } from "./hooks";

export const HomePage = (): React.ReactElement => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    projects,
    isLoading: isLoadingProjects,
    error: projectsError,
  } = useProjects();

  const {
    data: entriesData,
    isLoading: isLoadingEntries,
    error: entriesError,
    createEntry,
    deleteEntry,
  } = useTimeEntries();

  const handleSubmit = async (entry: TimeEntryCreateDto): Promise<void> => {
    setIsSubmitting(true);

    try {
      await createEntry(entry);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: number): Promise<void> => {
    await deleteEntry(id);
  };

  const isLoading = isLoadingProjects || isLoadingEntries;
  const error = projectsError || entriesError;

  return (
    <main className="min-h-screen bg-background">
      <div className="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <header className="mb-8">
          <Heading level="h1">Mini Time Tracker</Heading>

          <Text variant="muted" className="mt-2">
            Track your work hours across projects
          </Text>
        </header>

        {error && (
          <Alert variant="destructive" className="mb-6">
            <AlertDescription>
              Failed to load data: {error.message}
            </AlertDescription>
          </Alert>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>New Entry</CardTitle>
              </CardHeader>

              <CardContent>
                {isLoadingProjects ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Loader2 className="h-5 w-5 animate-spin" />
                      <Text variant="muted" as="span">Loading...</Text>
                    </div>
                  </div>
                ) : (
                  <Form
                    formType="timeEntry"
                    projects={projects}
                    onSubmit={handleSubmit}
                    isSubmitting={isSubmitting}
                  />
                )}
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Card>
              <CardContent className="pt-6">
                <EntryHistory
                  groupedEntries={entriesData?.groupedEntries ?? []}
                  grandTotal={entriesData?.grandTotal ?? 0}
                  onDeleteEntry={handleDelete}
                  isLoading={isLoading}
                />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
};
