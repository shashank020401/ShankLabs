
import { Heading, Text } from "@/components/typography";
import {
  Container,
  Section,
  Stack,
  Grid,
} from "@/components/layout";

import { SectionHeading } from "@/components/shared/section-heading";

const spacingSamples = [
  { label: "4px", className: "w-1" },
  { label: "8px", className: "w-2" },
  { label: "12px", className: "w-3" },
  { label: "16px", className: "w-4" },
  { label: "24px", className: "w-6" },
  { label: "32px", className: "w-8" },
  { label: "48px", className: "w-12" },
  { label: "64px", className: "w-16" },
  { label: "96px", className: "w-24" },
  { label: "128px", className: "w-32" },
] as const;

const headingSamples = [
  { variant: "display-xl", label: "Display XL", text: "ShankLabs." },
  { variant: "display", label: "Display", text: "Explore." },
  { variant: "h1", label: "Heading 1", text: "Build." },
  { variant: "h2", label: "Heading 2", text: "Learn." },
  { variant: "h3", label: "Heading 3", text: "Innovate." },
  { variant: "h4", label: "Heading 4", text: "Discover Projects" },
  { variant: "h5", label: "Heading 5", text: "Component Foundation" },
  { variant: "h6", label: "Heading 6", text: "Supporting Heading" },
] as const;

export function TypographyPreview() {
  return (
    <Stack gap="xl">

      {/* Typography Scale */}

      <section className="space-y-6">
        <SectionHeading
          eyebrow="Design System"
          title="Typography Scale"
          description="Fluid heading sizes with our official Arima Madurai typography."
        />

        <Stack gap="lg">
          {headingSamples.map(({ variant, label, text }) => (
            <div
              key={variant}
              className="min-w-0 border-b border-border pb-5"
            >
              <Text
                variant="caption"
                tone="muted"
                className="mb-3"
              >
                {label}
              </Text>

              <Heading
                as="h3"
                variant={variant}
                tone={variant === "display-xl" ? "accent" : "default"}
              >
                {text}
              </Heading>
            </div>
          ))}
        </Stack>
      </section>

      {/* Body Typography */}

      <section className="space-y-6">
        <Heading as="h2" variant="h3">
          Body Typography
        </Heading>

        <Stack gap="lg">
          <Text variant="lead" measure="body">
            A digital ecosystem for developers,
            creators, and learners.
          </Text>

          <Text variant="body-lg" measure="body">
            Explore innovative projects, discover
            valuable resources, and develop new skills
            through meaningful learning experiences.
          </Text>

          <Text variant="body" measure="body">
            ShankLabs combines professional development,
            creative exploration, and accessible
            education within a unified digital platform.
          </Text>

          <Text variant="body-sm" tone="muted">
            Supporting content and secondary information.
          </Text>

          <Text variant="caption" tone="subtle">
            Caption typography for metadata and descriptions.
          </Text>

          <Text variant="overline" tone="accent">
            Explore. Build. Learn. Innovate.
          </Text>
        </Stack>
      </section>

      {/* Text Tones */}

      <section className="space-y-4">
        <Heading as="h2" variant="h3">
          Semantic Text Tones
        </Heading>

        <Grid columns="two" gap="sm">
          <Text tone="default">Default text</Text>
          <Text tone="muted">Muted text</Text>
          <Text tone="subtle">Subtle text</Text>
          <Text tone="accent">Accessible accent</Text>
          <Text tone="success">Success feedback</Text>
          <Text tone="warning">Warning feedback</Text>
          <Text tone="error">Error feedback</Text>
          <Text tone="info">Informational feedback</Text>
        </Grid>
      </section>

      {/* Spacing Scale */}

      <section className="space-y-4">
        <Heading as="h2" variant="h3">
          Spacing Scale
        </Heading>

        <Stack gap="sm">
          {spacingSamples.map(({ label, className }) => (
            <div
              key={label}
              className="flex items-center gap-4"
            >
              <Text
                as="span"
                variant="caption"
                tone="muted"
                className="w-14 shrink-0"
              >
                {label}
              </Text>

              <div
                aria-hidden="true"
                className={`h-4 rounded-sm bg-brand-primary ${className}`}
              />
            </div>
          ))}
        </Stack>
      </section>

      {/* Responsive Grid */}

      <section className="space-y-4">
        <Heading as="h2" variant="h3">
          Responsive Grid
        </Heading>

        <Grid columns="three">
          {Array.from({ length: 6 }, (_, index) => (
            <div
              key={index}
              className="flex min-h-28 items-center justify-center rounded-xl border border-border bg-surface p-card-padding"
            >
              <Text weight="semibold" tone="accent">
                Grid Item {index + 1}
              </Text>
            </div>
          ))}
        </Grid>
      </section>

      {/* Composed Layout */}

      <Section
        spacing="compact"
        surface="surface"
        className="rounded-2xl border border-border"
      >
        <Container size="lg">
          <SectionHeading
            eyebrow="Layout Composition"
            title="Consistency by design."
            description="A reusable combination of sections, containers, typography and spacing."
            align="center"
          />
        </Container>
      </Section>

    </Stack>
  );
}
