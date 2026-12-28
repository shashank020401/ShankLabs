
"use client";

import { useState } from "react";

import {
  ArrowUpRight,
  Layers,
  RefreshCw,
  Sparkles,
  Zap,
} from "lucide-react";

import {
  FadeIn,
  ScrollReveal,
  StaggerContainer,
  StaggerItem,
  ScaleIn,
  AnimatedText,
  MotionPressable,
} from "@/components/animations";

import { Heading, Text } from "@/components/typography";
import { Stack, Grid } from "@/components/layout";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { useMotionPreference } from "@/hooks/use-motion-preference";

const staggerSamples = [
  { title: "Explore", icon: Sparkles },
  { title: "Build", icon: Layers },
  { title: "Learn", icon: Zap },
  { title: "Innovate", icon: ArrowUpRight },
];

const sampleClassName =
  "flex min-h-32 min-w-0 flex-col items-center " +
  "justify-center gap-3 rounded-xl border border-border " +
  "bg-surface p-6 text-center";

export function AnimationPreview() {
  const [replayKey, setReplayKey] = useState(0);

  const { isReady, reducedMotion } = useMotionPreference();

  return (
    <Stack gap="xl">
      <SectionHeading
        eyebrow="Motion System"
        title="Designed to move."
        description="Explore the reusable animation primitives that power the ShankLabs experience."
      />

      {/* Motion Preferences */}

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border bg-surface p-4">
        <Stack gap="sm">
          <Text weight="semibold">
            Motion preference
          </Text>

<Text variant="body-sm" tone="muted">
  {!isReady
    ? "Detecting motion preference..."
    : reducedMotion
      ? "Reduced motion enabled"
      : "Animations enabled"}
</Text>
        </Stack>

        <Button
          variant="outline"
          onClick={() => setReplayKey((key) => key + 1)}
        >
          <RefreshCw
            className="size-4"
            aria-hidden="true"
          />

          Replay animations
        </Button>
      </div>

      {/* Remount only the demonstration area */}

      <Stack key={replayKey} gap="xl">
        {/* FadeIn and ScaleIn */}

        <section className="space-y-4">
          <Heading as="h3" variant="h3">
            Entrance Animations
          </Heading>

          <Grid columns="two">
            <FadeIn
              direction="up"
              className={sampleClassName}
            >
              <Sparkles
                className="size-8 text-accent-text"
                aria-hidden="true"
              />

              <Text weight="bold">Fade In</Text>

              <Text variant="caption" tone="muted">
                Vertical entrance
              </Text>
            </FadeIn>

            <ScaleIn
              delay={0.1}
              className={sampleClassName}
            >
              <Layers
                className="size-8 text-accent-text"
                aria-hidden="true"
              />

              <Text weight="bold">Scale In</Text>

              <Text variant="caption" tone="muted">
                Subtle scaling entrance
              </Text>
            </ScaleIn>
          </Grid>
        </section>

        {/* Stagger */}

        <section className="space-y-4">
          <Heading as="h3" variant="h3">
            Stagger Animation
          </Heading>

          <StaggerContainer
            trigger="mount"
            stagger={0.12}
            className="grid grid-cols-1 gap-layout-grid sm:grid-cols-2 xl:grid-cols-4"
          >
            {staggerSamples.map(({ title, icon: Icon }) => (
              <StaggerItem
                key={title}
                className={sampleClassName}
              >
                <Icon
                  className="size-8 text-accent-text"
                  aria-hidden="true"
                />

                <Text weight="semibold">
                  {title}
                </Text>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </section>

        {/* AnimatedText */}

        <section className="space-y-4">
          <Heading as="h3" variant="h3">
            Animated Typography
          </Heading>

          <div className="rounded-2xl border border-border bg-surface px-6 py-12 text-center">
            <Heading
              as="h4"
              variant="display"
              tone="accent"
              align="center"
            >
              <AnimatedText
                text="Explore. Build. Learn. Innovate."
                mode="words"
                trigger="viewport"
              />
            </Heading>
          </div>
        </section>

        {/* ScrollReveal */}

        <section className="space-y-4">
          <Heading as="h3" variant="h3">
            Scroll Reveal
          </Heading>

          <Text variant="body-sm" tone="muted">
            Scroll down to reveal the following elements.
          </Text>

          <Grid columns="two">
            <ScrollReveal
              direction="right"
              className={sampleClassName}
            >
              <Text weight="bold">
                Reveal from left
              </Text>
            </ScrollReveal>

            <ScrollReveal
              direction="left"
              delay={0.1}
              className={sampleClassName}
            >
              <Text weight="bold">
                Reveal from right
              </Text>
            </ScrollReveal>

            <ScrollReveal
              direction="up"
              className={sampleClassName}
            >
              <Text weight="bold">
                Reveal from bottom
              </Text>
            </ScrollReveal>

            <ScrollReveal
              direction="none"
              delay={0.1}
              className={sampleClassName}
            >
              <Text weight="bold">
                Opacity-only reveal
              </Text>
            </ScrollReveal>
          </Grid>
        </section>
      </Stack>

      {/* Microinteractions */}

      <section className="space-y-4">
        <Heading as="h3" variant="h3">
          Interaction Feedback
        </Heading>

        <Text variant="body-sm" tone="muted">
          Hover, press, or use your keyboard to test
          the interaction primitive.
        </Text>

        <div className="flex flex-wrap items-center gap-4">
          <MotionPressable
            className="inline-flex min-h-target items-center justify-center gap-2 rounded-xl bg-brand-primary px-6 py-3 font-semibold text-brand-black"
          >
            <Zap
              className="size-4"
              aria-hidden="true"
            />

            Interactive Button
          </MotionPressable>

          <MotionPressable
            disabled
            className="inline-flex min-h-target cursor-not-allowed items-center justify-center rounded-xl border border-border bg-surface px-6 py-3 font-semibold text-foreground-muted opacity-60"
          >
            Disabled Button
          </MotionPressable>
        </div>
      </section>
    </Stack>
  );
}
