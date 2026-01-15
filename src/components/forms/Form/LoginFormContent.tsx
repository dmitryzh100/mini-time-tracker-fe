"use client";

import { FC, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInSchema, SignInFormValues } from "@common/schemas";
import { ApiError } from "@common/types";
import { useAuth } from "@/providers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Text } from "@/components/ui/typography";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface LoginFormContentProps {
  onSuccess?: () => void;
}

export const LoginFormContent: FC<LoginFormContentProps> = (props) => {
  const { onSuccess } = props;

  const { signIn } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (data: SignInFormValues): Promise<void> => {
    setIsSubmitting(true);

    try {
      await signIn(data);
      onSuccess?.();
    } catch (error) {
      const apiError = error as ApiError;
      setError("root", { message: apiError.message || "Invalid credentials" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <fieldset disabled={isSubmitting} className="space-y-4">
        <legend className="sr-only">Sign in credentials</legend>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>

          <Input
            type="email"
            id="email"
            {...register("email")}
            placeholder="Enter your email"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
          />

          {errors.email && (
            <Text variant="error" id="email-error" role="alert">
              {errors.email.message}
            </Text>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="password">Password</Label>

          <Input
            type="password"
            id="password"
            {...register("password")}
            placeholder="Enter your password"
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
          />

          {errors.password && (
            <Text variant="error" id="password-error" role="alert">
              {errors.password.message}
            </Text>
          )}
        </div>
      </fieldset>

      {errors.root && (
        <Alert variant="destructive" aria-live="polite">
          <AlertDescription>{errors.root.message}</AlertDescription>
        </Alert>
      )}

      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Signing in..." : "Sign In"}
      </Button>
    </form>
  );
};
