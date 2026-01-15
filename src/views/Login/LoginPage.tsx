"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { ROUTES } from "@common/constants";
import { Card, CardContent } from "@/components/ui/card";
import { Heading, Text } from "@/components/ui/typography";
import { Form } from "@/components/forms";

export const LoginPage = (): React.ReactElement => {
  const router = useRouter();

  const handleSuccess = (): void => {
    router.push(ROUTES.HOME);
  };

  return (
    <main className="min-h-screen flex items-center justify-center bg-background py-12 px-4 sm:px-6 lg:px-8">
      <section className="max-w-md w-full space-y-8">
        <header className="text-center">
          <Heading level="h1" className="text-center">
            Mini Time Tracker
          </Heading>

          <Heading level="h2" as="h2" className="mt-6 text-center">
            Sign in to your account
          </Heading>
        </header>

        <Card>
          <CardContent className="pt-6">
            <Form formType="login" onSuccess={handleSuccess} />

            <nav className="mt-6 text-center space-y-2" aria-label="Account navigation">
              <Text variant="muted" as="p" className="text-center">
                Don&apos;t have an account?{" "}
                <Link
                  href={ROUTES.REGISTER}
                  className="font-medium text-primary hover:text-primary/80"
                >
                  Sign up
                </Link>
              </Text>

              <Text variant="muted" as="p" className="text-center">
                <Link
                  href={ROUTES.FORGOT_PASSWORD}
                  className="font-medium text-primary hover:text-primary/80"
                >
                  Forgot your password?
                </Link>
              </Text>
            </nav>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
