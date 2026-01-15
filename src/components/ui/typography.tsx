import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const headingVariants = cva("font-semibold tracking-tight text-foreground", {
  variants: {
    level: {
      h1: "text-4xl font-bold lg:text-5xl",
      h2: "text-3xl font-bold",
      h3: "text-2xl font-semibold",
      h4: "text-xl font-semibold",
    },
  },
  defaultVariants: {
    level: "h1",
  },
});

type HeadingLevel = "h1" | "h2" | "h3" | "h4";

interface HeadingProps
  extends React.HTMLAttributes<HTMLHeadingElement>,
    VariantProps<typeof headingVariants> {
  as?: HeadingLevel;
}

const Heading = ({
  className,
  level = "h1",
  as,
  ...props
}: HeadingProps): React.ReactElement => {
  const Component = as || level || "h1";

  return (
    <Component className={cn(headingVariants({ level }), className)} {...props} />
  );
};

const textVariants = cva("text-foreground", {
  variants: {
    variant: {
      default: "text-base",
      lead: "text-xl text-muted-foreground",
      large: "text-lg font-semibold",
      small: "text-sm font-medium leading-none",
      muted: "text-sm text-muted-foreground",
      error: "text-sm text-destructive",
      success: "text-sm text-green-600",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

interface TextProps
  extends React.HTMLAttributes<HTMLParagraphElement>,
    VariantProps<typeof textVariants> {
  as?: "p" | "span" | "div";
}

const Text = ({
  className,
  variant,
  as: Component = "p",
  ...props
}: TextProps): React.ReactElement => (
  <Component className={cn(textVariants({ variant }), className)} {...props} />
);

interface InlineCodeProps extends React.HTMLAttributes<HTMLElement> {}

const InlineCode = ({
  className,
  ...props
}: InlineCodeProps): React.ReactElement => (
  <code
    className={cn(
      "relative rounded bg-muted px-[0.3rem] py-[0.2rem] font-mono text-sm font-semibold",
      className
    )}
    {...props}
  />
);

interface BlockquoteProps extends React.HTMLAttributes<HTMLQuoteElement> {}

const Blockquote = ({
  className,
  ...props
}: BlockquoteProps): React.ReactElement => (
  <blockquote
    className={cn("mt-6 border-l-2 pl-6 italic", className)}
    {...props}
  />
);

interface ListProps extends React.HTMLAttributes<HTMLUListElement> {
  ordered?: boolean;
}

const List = ({
  className,
  ordered = false,
  ...props
}: ListProps): React.ReactElement => {
  const Component = ordered ? "ol" : "ul";

  return (
    <Component
      className={cn(
        "my-6 ml-6 [&>li]:mt-2",
        ordered ? "list-decimal" : "list-disc",
        className
      )}
      {...props}
    />
  );
};

export {
  Heading,
  Text,
  InlineCode,
  Blockquote,
  List,
  headingVariants,
  textVariants,
};
