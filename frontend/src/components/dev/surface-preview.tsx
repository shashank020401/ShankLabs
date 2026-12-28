
"use client";

import { useState } from "react";

import {
  ArrowUpRight,
  BookOpen,
  Code2,
  Download,
  GraduationCap,
  Layers3,
  SearchX,
  Sparkles,
  Users,
  Award,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SearchInput } from "@/components/forms";

import {
  Surface,
  InteractiveCard,
  SpotlightCard,
  TiltCard,
  FeatureCard,
  StatCard,
  EmptyState,
  type SurfaceProps,
} from "@/components/surfaces";

import {
  Heading,
  Text,
} from "@/components/typography";

import {
  Grid,
  Stack,
} from "@/components/layout";

import { SectionHeading } from
  "@/components/shared/section-heading";

const surfaceOptions: {
  variant: SurfaceProps["variant"];
  title: string;
  description: string;
}[] = [
  {
    variant: "default",
    title: "Default",
    description: "Standard content surface.",
  },
  {
    variant: "elevated",
    title: "Elevated",
    description: "Additional visual depth.",
  },
  {
    variant: "outline",
    title: "Outline",
    description: "Minimal bordered surface.",
  },
  {
    variant: "subtle",
    title: "Subtle",
    description: "Secondary content grouping.",
  },
  {
    variant: "glass",
    title: "Glass",
    description: "Translucent layered surface.",
  },
  {
    variant: "brand",
    title: "Brand",
    description: "High-emphasis brand surface.",
  },
  {
    variant: "accent",
    title: "Accent",
    description: "Soft brand-colored surface.",
  },
  {
    variant: "ghost",
    title: "Ghost",
    description: "Minimal transparent surface.",
  },
];

const sampleProjects = [
  "React UI Library",
  "Next.js Portfolio",
  "TypeScript Toolkit",
];

export function SurfacePreview() {
  const [search, setSearch] = useState("Python");

  const [feedback, setFeedback] = useState("");

  const filteredProjects =
    sampleProjects.filter((project) =>
      project
        .toLowerCase()
        .includes(search.toLowerCase()),
    );

  return (
    <Stack gap="xl">
      <SectionHeading
        eyebrow="Surface System"
        title="Built to stand out."
        description="Purposeful depth, refined interactions and reusable card compositions."
      />

      {/* Surface variants */}

      <section className="space-y-5">
        <Heading as="h3" variant="h3">
          Surface Variants
        </Heading>

        <Grid columns="four">
          {surfaceOptions.map((item) => (
            <Surface
              key={item.variant}
              variant={item.variant}
              padding="compact"
              className="min-h-36"
            >
              <h4 className="font-heading text-h5">
                {item.title}
              </h4>

              <p
                className={
                  item.variant === "brand"
                    ? "mt-2 text-sm text-brand-black"
                    : "mt-2 text-sm text-foreground-muted"
                }
              >
                {item.description}
              </p>
            </Surface>
          ))}
        </Grid>
      </section>

      {/* Interactive surfaces */}

      <section className="space-y-5">
        <Heading as="h3" variant="h3">
          Interactive Surfaces
        </Heading>

        <Text variant="body-sm" tone="muted">
          Move your pointer over each surface
          to explore its interaction effect.
        </Text>

        <Grid columns="three">
          <InteractiveCard className="h-full">
            <Stack gap="lg">
              <Layers3
                className="size-8 text-accent-text"
                aria-hidden="true"
              />

              <Heading as="h4" variant="h4">
                Interactive
              </Heading>

              <Text variant="body-sm" tone="muted">
                Smooth hover lift, border feedback
                and theme-aware shadows.
              </Text>
            </Stack>
          </InteractiveCard>

          <SpotlightCard className="h-full">
            <Stack gap="lg">
              <Sparkles
                className="size-8 text-accent-text"
                aria-hidden="true"
              />

              <Heading as="h4" variant="h4">
                Spotlight
              </Heading>

              <Text variant="body-sm" tone="muted">
                Decorative lighting that follows
                the pointer position.
              </Text>
            </Stack>
          </SpotlightCard>

          <TiltCard
            wrapperClassName="h-full"
            maxTilt={5}
          >
            <Stack gap="lg">
              <Code2
                className="size-8 text-accent-text"
                aria-hidden="true"
              />

              <Heading as="h4" variant="h4">
                Tilt
              </Heading>

              <Text variant="body-sm" tone="muted">
                Controlled three-dimensional
                movement with spring interpolation.
              </Text>
            </Stack>
          </TiltCard>
        </Grid>
      </section>

      {/* Feature cards */}

      <section className="space-y-5">
        <Heading as="h3" variant="h3">
          Feature Cards
        </Heading>

        <Grid columns="three">
          <FeatureCard
            headingAs="h4"
            icon={<Code2 />}
            eyebrow="Development"
            title="Explore Projects"
            description="Discover innovative applications and practical development experiments."
            action={
              <Button
                variant="outline"
                onClick={() =>
                  setFeedback(
                    "Projects demonstration selected.",
                  )
                }
              >
                Explore
                <ArrowUpRight aria-hidden="true" />
              </Button>
            }
          />

          <FeatureCard
            headingAs="h4"
            icon={<GraduationCap />}
            eyebrow="Education"
            title="Learning Hub"
            description="Develop practical skills through structured learning experiences."
            action={
              <Button
                variant="outline"
                onClick={() =>
                  setFeedback(
                    "Learning demonstration selected.",
                  )
                }
              >
                Discover
                <ArrowUpRight aria-hidden="true" />
              </Button>
            }
          />

          <FeatureCard
            headingAs="h4"
            icon={<BookOpen />}
            eyebrow="Resources"
            title="Developer Library"
            description="Access useful documentation, guides and learning resources."
            action={
              <Button
                variant="outline"
                onClick={() =>
                  setFeedback(
                    "Resources demonstration selected.",
                  )
                }
              >
                Browse
                <ArrowUpRight aria-hidden="true" />
              </Button>
            }
          />
        </Grid>

        <p
          role="status"
          className="min-h-6 text-sm text-foreground-muted"
        >
          {feedback}
        </p>
      </section>

      {/* Statistics cards */}

      <section className="space-y-5">
        <Heading as="h3" variant="h3">
          Statistics Cards
        </Heading>

        <Text variant="body-sm" tone="muted">
          Fictional metrics for component testing.
        </Text>

        <Grid columns="four">
          <StatCard
            label="Projects"
            value="24"
            icon={<Code2 />}
            trend={{
              value: "+4",
              direction: "up",
              sentiment: "positive",
              label: "this month",
            }}
          />

          <StatCard
            label="Downloads"
            value="2,480"
            icon={<Download />}
            trend={{
              value: "12.8%",
              direction: "up",
              sentiment: "positive",
            }}
          />

          <StatCard
            label="Active Learners"
            value="386"
            icon={<Users />}
            trend={{
              value: "8.2%",
              direction: "up",
              sentiment: "positive",
            }}
          />

          <StatCard
            label="Certificates"
            value="128"
            icon={<Award />}
            trend={{
              value: "+16",
              direction: "up",
              sentiment: "positive",
            }}
          />
        </Grid>
      </section>

      {/* Empty state */}

      <section className="space-y-5">
        <Heading as="h3" variant="h3">
          Empty States
        </Heading>

        <SearchInput
          aria-label="Search sample projects"
          value={search}
          onValueChange={setSearch}
          placeholder="Search sample projects..."
        />

        {filteredProjects.length === 0 ? (
          <EmptyState
            headingAs="h4"
            icon={<SearchX />}
            title="No projects found"
            description="Try a different keyword to discover matching sample projects."
            action={
              <Button
                variant="outline"
                onClick={() => setSearch("")}
              >
                Clear search
              </Button>
            }
          />
        ) : (
          <Grid columns="three">
            {filteredProjects.map((project) => (
              <Surface key={project}>
                <Heading as="h4" variant="h5">
                  {project}
                </Heading>
              </Surface>
            ))}
          </Grid>
        )}
      </section>
    </Stack>
  );
}
