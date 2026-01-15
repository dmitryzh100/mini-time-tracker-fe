"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { authService } from "@services/index";
import { ROUTES } from "@common/constants";
import { Heading, Text } from "@/components/ui/typography";
import { ApiError } from "@common/types";
import { VerificationStatus, StatusContent, StatusContentResolver } from "./types";

const statusContentResolvers: Record<VerificationStatus, StatusContentResolver> = {
  [VerificationStatus.Loading]: () => ({
    icon: <Loader2 className="h-16 w-16 animate-spin text-primary mx-auto" aria-hidden="true" />,
    title: "Verifying your email...",
    description: "Please wait while we verify your email address.",
    navigation: null,
  }),

  [VerificationStatus.Success]: () => ({
    icon: <CheckCircle className="h-16 w-16 text-green-500 mx-auto" aria-hidden="true" />,
    title: "Email Verified!",
    description: "Your email has been successfully verified. You can now sign in to your account.",
    navigation: (
      <nav className="mt-4">
        <Button asChild>
          <Link href={ROUTES.LOGIN}>Go to Login</Link>
        </Button>
      </nav>
    ),
  }),

  [VerificationStatus.Error]: (errorMessage) => ({
    icon: <XCircle className="h-16 w-16 text-destructive mx-auto" aria-hidden="true" />,
    title: "Verification Failed",
    description: errorMessage,
    navigation: (
      <nav className="flex flex-col gap-2 mt-4">
        <Button asChild variant="outline">
          <Link href={ROUTES.LOGIN}>Go to Login</Link>
        </Button>

        <Button asChild variant="ghost">
          <Link href={ROUTES.REGISTER}>Create New Account</Link>
        </Button>
      </nav>
    ),
  }),
};

const getAriaAttributes = (status: VerificationStatus): Record<string, string | boolean> => {
  const ariaMap: Record<VerificationStatus, Record<string, string | boolean>> = {
    [VerificationStatus.Loading]: { "aria-busy": true, "aria-live": "polite" },
    [VerificationStatus.Success]: { role: "status", "aria-live": "polite" },
    [VerificationStatus.Error]: { role: "alert", "aria-live": "assertive" },
  };

  return ariaMap[status];
};

export const VerifyEmailPage = (): React.ReactElement => {
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [status, setStatus] = useState<VerificationStatus>(VerificationStatus.Loading);
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    const verifyEmail = async (): Promise<void> => {
      if (!token) {
        setStatus(VerificationStatus.Error);
        setErrorMessage("No verification token provided.");

        return;
      }

      try {
        await authService.verifyEmail({ token });
        setStatus(VerificationStatus.Success);
      } catch (err) {
        const apiError = err as ApiError;
        setStatus(VerificationStatus.Error);
        setErrorMessage(apiError.message || "Failed to verify email. The link may have expired.");
      }
    };

    verifyEmail();
  }, [token]);

  const content: StatusContent = statusContentResolvers[status](errorMessage);
  const ariaAttributes = getAriaAttributes(status);

  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-4">
      <section className="w-full max-w-md text-center">
        <article className="space-y-4" {...ariaAttributes}>
          {content.icon}

          <Heading level="h1" className="text-2xl">
            {content.title}
          </Heading>

          <Text variant="muted">{content.description}</Text>

          {content.navigation}
        </article>
      </section>
    </main>
  );
};
