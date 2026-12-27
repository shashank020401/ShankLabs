
import type { ComponentPropsWithoutRef } from "react";

import { Heading, Text } from "@/components/typography";
import { Stack } from "@/components/layout";
import { cn } from "@/lib/utils";

interface SectionHeadingProps
  extends Omit<ComponentPropsWithoutRef<"div">, "title"> {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  as?: "h1" | "h2" | "h3";
  headingId?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as = "h2",
  headingId,
  className,
  ...props
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <Stack
      gap="md"
      align={centered ? "center" : "start"}
      className={cn(
        "w-full",
        centered ? "text-center" : "text-left",
        className,
      )}
      {...props}
    >
      {eyebrow && (
        <div className="flex items-center gap-2">
          <span
            aria-hidden="true"
            className="size-2 rounded-full bg-accent-text"
          />

          <Text
            as="span"
            variant="overline"
            tone="accent"
          >
            {eyebrow}
          </Text>
        </div>
      )}

      <Heading
        as={as}
        variant="h2"
        align={align}
        id={headingId}
      >
        {title}
      </Heading>

      {description && (
        <Text
          variant="body-lg"
          tone="muted"
          measure="body"
          align={align}
        >
          {description}
        </Text>
      )}
    </Stack>
  );
}
