"use client";

import { FC, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpSchema, SignUpFormValues } from "@common/schemas";
import { ApiError } from "@common/types";
import { useAuth } from "@/providers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Text } from "@/components/ui/typography";
import { Alert, AlertDescription } from "@/components/ui/alert";

interface RegisterFormContentProps {
  onSuccess?: (message: string) => void;
}

export const RegisterFormContent: FC<RegisterFormContentProps> = (props) => {
  const { onSuccess } = props;

  const { signUp } = useAuth();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
      firstName: "",
      lastName: "",
    },
  });

  const onSubmit = async (data: SignUpFormValues): Promise<void> => {
    setIsSubmitting(true);

    try {
      const message = await signUp({
        email: data.email,
        password: data.password,
        firstName: data.firstName || undefined,
        lastName: data.lastName || undefined,
      });
      onSuccess?.(message);
    } catch (error) {
      const apiError = error as ApiError;

      if (apiError.errors && apiError.errors.length > 0) {
        apiError.errors.forEach((validationError) => {
          const field = validationError.field as keyof SignUpFormValues;

          if (["email", "password", "firstName", "lastName"].includes(field)) {
            setError(field, { message: validationError.message });
          }
        });
      } else {
        setError("root", { message: apiError.message || "Registration failed" });
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <fieldset disabled={isSubmitting} className="space-y-4">
        <legend className="sr-only">Account information</legend>

        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="firstName">First Name</Label>

            <Input
              type="text"
              id="firstName"
              {...register("firstName")}
              placeholder="John"
              aria-invalid={!!errors.firstName}
              aria-describedby={errors.firstName ? "firstName-error" : undefined}
            />

            {errors.firstName && (
              <Text variant="error" id="firstName-error" role="alert">
                {errors.firstName.message}
              </Text>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="lastName">Last Name</Label>

            <Input
              type="text"
              id="lastName"
              {...register("lastName")}
              placeholder="Doe"
              aria-invalid={!!errors.lastName}
              aria-describedby={errors.lastName ? "lastName-error" : undefined}
            />

            {errors.lastName && (
              <Text variant="error" id="lastName-error" role="alert">
                {errors.lastName.message}
              </Text>
            )}
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>

          <Input
            type="email"
            id="email"
            {...register("email")}
            placeholder="john@example.com"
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
            placeholder="Min 8 chars, uppercase, lowercase, number"
            aria-invalid={!!errors.password}
            aria-describedby={errors.password ? "password-error" : undefined}
          />

          {errors.password && (
            <Text variant="error" id="password-error" role="alert">
              {errors.password.message}
            </Text>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="confirmPassword">Confirm Password</Label>

          <Input
            type="password"
            id="confirmPassword"
            {...register("confirmPassword")}
            placeholder="Repeat your password"
            aria-invalid={!!errors.confirmPassword}
            aria-describedby={errors.confirmPassword ? "confirmPassword-error" : undefined}
          />

          {errors.confirmPassword && (
            <Text variant="error" id="confirmPassword-error" role="alert">
              {errors.confirmPassword.message}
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
        {isSubmitting ? "Creating account..." : "Create Account"}
      </Button>
    </form>
  );
};
