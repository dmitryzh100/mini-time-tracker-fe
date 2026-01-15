"use client";

import { useState } from "react";
import Link from "next/link";
import { ROUTES } from "@common/constants";
import { Card, CardContent } from "@/components/ui/card";
import { Heading, Text } from "@/components/ui/typography";
import { Form } from "@/components/forms";
import { PageState, ContentResolver } from "./types";

const contentResolvers: Record<PageState, ContentResolver> = {
  form: ({ onSuccess }) => ({
    subtitle: "Create your account",
    cardContent: <Form formType="register" onSuccess={onSuccess} />,
    navContent: (
      <Text variant="muted" as="p">
        Already have an account?{" "}
        <Link
          href={ROUTES.LOGIN}
          className="font-medium text-primary hover:text-primary/80"
        >
          Sign in
        </Link>
      </Text>
    ),
  }),

  success: ({ successMessage }) => ({
    subtitle: "Registration Successful",
    cardContent: (
      <aside
        role="alert"
        aria-live="polite"
        className="p-4 bg-green-50 border border-green-200 rounded-md"
      >
        <Text variant="success">{successMessage}</Text>
      </aside>
    ),
    navContent: (
      <Link
        href={ROUTES.LOGIN}
        className="font-medium text-primary hover:text-primary/80"
      >
        Go to Sign In
      </Link>
    ),
  }),
};

export const RegisterPage = (): React.ReactElement => {
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSuccess = (message: string): void => {
    setSuccessMessage(message);
  };

  const pageState: PageState = successMessage ? "success" : "form";

  const { subtitle, cardContent, navContent } = contentResolvers[pageState]({
    successMessage: successMessage ?? "",
    onSuccess: handleSuccess,
  });

  return (
    <main className="min-h-screen flex items-center justify-center bg-background py-12 px-4 sm:px-6 lg:px-8">
      <section className="max-w-md w-full space-y-8">
        <header className="text-center">
          <Heading level="h1" className="text-center">
            Mini Time Tracker
          </Heading>

          <Heading level="h2" as="h2" className="mt-6 text-center">
            {subtitle}
          </Heading>
        </header>

        <Card>
          <CardContent className="pt-6">
            {cardContent}

            <nav className="mt-6 text-center" aria-label="Account navigation">
              {navContent}
            </nav>
          </CardContent>
        </Card>
      </section>
    </main>
  );
};
