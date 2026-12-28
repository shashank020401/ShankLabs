
"use client";

import { useEffect, useRef, useState } from "react";

import {
  ArrowRight,
  ArrowUpRight,
  Download,
  Heart,
  Plus,
  Settings,
  Share2,
  Trash2,
} from "lucide-react";

import { FaGithub } from "react-icons/fa";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { ActionButton } from "@/components/shared/action-button";
import { IconButton } from "@/components/shared/icon-button";

import {
  StatusBadge,
  type Status,
} from "@/components/shared/status-badge";

import { DifficultyBadge } from "@/components/shared/difficulty-badge";

import { Heading, Text } from "@/components/typography";
import { Stack } from "@/components/layout";
import { SectionHeading } from "@/components/shared/section-heading";

const statuses: Status[] = [
  "active",
  "inactive",
  "completed",
  "pending",
  "in-progress",
  "failed",
  "draft",
  "verified",
  "unverified",
  "coming-soon",
];

export function ButtonBadgePreview() {
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState("");

  const timerRef = useRef<
    ReturnType<typeof setTimeout> | null
  >(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  function simulateAction() {
    if (timerRef.current !== null) return;

    setLoading(true);
    setFeedback("Processing demonstration...");

    timerRef.current = setTimeout(() => {
      setLoading(false);
      setFeedback("Demonstration completed successfully.");
      timerRef.current = null;
    }, 2000);
  }

  return (
    <Stack gap="xl">
      <SectionHeading
        eyebrow="Interaction System"
        title="Every interaction matters."
        description="Explore our premium buttons, accessible actions, semantic badges and component states."
      />

      {/* Button variants */}

      <section className="space-y-4">
        <Heading as="h3" variant="h3">
          Button Variants
        </Heading>

        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>

          <Button variant="secondary">
            Secondary
          </Button>

          <Button variant="outline">
            Outline
          </Button>

          <Button variant="ghost">
            Ghost
          </Button>

          <Button variant="destructive">
            Destructive
          </Button>

          <Button variant="link">
            Link
          </Button>
        </div>
      </section>

      {/* Button sizes */}

      <section className="space-y-4">
        <Heading as="h3" variant="h3">
          Button Sizes
        </Heading>

        <div className="flex flex-wrap items-center gap-3">
          <Button size="sm">Small</Button>

          <Button size="default">Default</Button>

          <Button size="lg">Large</Button>

          <Button size="xl">Extra Large</Button>
        </div>
      </section>

      {/* Action buttons */}

      <section className="space-y-4">
        <Heading as="h3" variant="h3">
          Premium Actions
        </Heading>

        <div className="flex flex-wrap items-center gap-3">
          <ActionButton
            trailingIcon={<ArrowUpRight />}
          >
            Explore Projects
          </ActionButton>

          <ActionButton
            variant="outline"
            leadingIcon={<Download />}
          >
            Download Source
          </ActionButton>

          <ActionButton
            variant="secondary"
            leadingIcon={<FaGithub  />}
          >
            View Repository
          </ActionButton>

          <ActionButton
            variant="ghost"
            trailingIcon={<ArrowRight />}
          >
            Discover More
          </ActionButton>
        </div>

        <div className="max-w-sm">
          <ActionButton
            fullWidth
            trailingIcon={<ArrowRight />}
          >
            Full Width Action
          </ActionButton>
        </div>
      </section>

      {/* Loading and disabled states */}

      <section className="space-y-4">
        <Heading as="h3" variant="h3">
          Loading and Disabled States
        </Heading>

        <Text variant="body-sm" tone="muted">
          Click the demonstration button to simulate
          a two-second asynchronous operation.
        </Text>

        <div className="flex flex-wrap items-center gap-3">
          <ActionButton
            leadingIcon={<Download />}
            loading={loading}
            loadingText="Processing..."
            onClick={simulateAction}
          >
            Simulate Download
          </ActionButton>

          <ActionButton
            variant="secondary"
            loading
          >
            Loading Example
          </ActionButton>

          <Button disabled>
            Disabled
          </Button>

          <Button variant="outline" disabled>
            Disabled Outline
          </Button>
        </div>

        <div
          role="status"
          aria-live="polite"
          className="min-h-6 text-sm text-foreground-muted"
        >
          {feedback}
        </div>
      </section>

      {/* Icon buttons */}

      <section className="space-y-4">
        <Heading as="h3" variant="h3">
          Icon Buttons
        </Heading>

        <div className="flex flex-wrap items-center gap-3">
          <IconButton
            icon={<Plus />}
            label="Add item"
            variant="default"
          />

          <IconButton
            icon={<Download />}
            label="Download source"
            variant="outline"
          />

          <IconButton
            icon={<FaGithub  />}
            label="View repository"
            variant="secondary"
          />

          <IconButton
            icon={<Settings />}
            label="Open settings"
          />

          <IconButton
            icon={<Share2 />}
            label="Share project"
          />

          <IconButton
            icon={<Heart />}
            label="Favorite project"
          />

          <IconButton
            icon={<Trash2 />}
            label="Delete item"
            variant="destructive"
          />
        </div>
      </section>

      {/* Base badges */}

      <section className="space-y-4">
        <Heading as="h3" variant="h3">
          Badge Variants
        </Heading>

        <div className="flex flex-wrap items-center gap-2">
          <Badge>Featured</Badge>

          <Badge variant="secondary">
            TypeScript
          </Badge>

          <Badge variant="outline">
            Open Source
          </Badge>

          <Badge variant="destructive">
            Critical
          </Badge>

          <Badge variant="brand">
            ShankLabs Exclusive
          </Badge>

          <Badge variant="success">
            Success
          </Badge>

          <Badge variant="warning">
            Warning
          </Badge>

          <Badge variant="error">
            Error
          </Badge>

          <Badge variant="info">
            Information
          </Badge>

          <Badge variant="neutral">
            Neutral
          </Badge>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Badge size="sm">Small</Badge>
          <Badge>Default</Badge>
          <Badge size="lg">Large</Badge>
        </div>
      </section>

      {/* Semantic status badges */}

      <section className="space-y-4">
        <Heading as="h3" variant="h3">
          Status Badges
        </Heading>

        <div className="flex flex-wrap items-center gap-2">
          {statuses.map((status) => (
            <StatusBadge
              key={status}
              status={status}
            />
          ))}
        </div>
      </section>

      {/* Course difficulty */}

      <section className="space-y-4">
        <Heading as="h3" variant="h3">
          Difficulty Badges
        </Heading>

        <div className="flex flex-wrap items-center gap-2">
          <DifficultyBadge difficulty="beginner" />

          <DifficultyBadge difficulty="intermediate" />

          <DifficultyBadge difficulty="advanced" />
        </div>
      </section>

      <div className="rounded-xl border border-border bg-surface p-4">
        <Text variant="body-sm" tone="muted">
          These components are internal demonstrations.
          Only the simulated download performs an
          interactive operation. No real downloads,
          repository actions or deletions are performed.
        </Text>
      </div>
    </Stack>
  );
}
