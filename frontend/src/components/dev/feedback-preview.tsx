
"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

import {
  Spinner,
  BrandLoader,
  LoadingState,
  LoadingOverlay,
  ProgressBar,
  InlineAlert,
  ErrorState,
  CardGridSkeleton,
} from "@/components/feedback";

import { Grid, Stack } from "@/components/layout";
import { Heading, Text } from "@/components/typography";

import { SectionHeading } from
  "@/components/shared/section-heading";

import { notify } from "@/lib/notifications";

const panelClass =
  "min-w-0 rounded-2xl border border-border bg-surface p-6";

export function FeedbackPreview() {
  const [progress, setProgress] = useState(65);
  const [processing, setProcessing] = useState(false);
  const [showAlert, setShowAlert] = useState(true);
  const [hasError, setHasError] = useState(true);

  async function simulateOperation() {
    if (processing) return;

    setProcessing(true);

    try {
      await new Promise<void>((resolve) => {
        window.setTimeout(resolve, 1800);
      });

      notify.success("Operation completed.");
    } finally {
      setProcessing(false);
    }
  }

  function simulatePromise() {
    const operation = new Promise<string>(
      (resolve) => {
        window.setTimeout(
          () => resolve("Resource ready"),
          2000,
        );
      },
    );

    notify.promise(operation, {
      loading: "Preparing resource...",
      success: "Resource is ready.",
      error: "Unable to prepare resource.",
    });
  }

  return (
    <Stack gap="xl">
      <SectionHeading
        eyebrow="Feedback System"
        title="Every action, acknowledged."
        description="Accessible loading indicators, progress, notifications and recoverable error experiences."
      />

      {/* Spinners */}

      <Stack gap="md">
        <Heading as="h3" variant="h4">
          Spinners
        </Heading>

        <div className={panelClass}>
          <div className="flex flex-wrap items-center justify-around gap-6">
            {(["sm", "md", "lg", "xl"] as const).map(
              (size) => (
                <div
                  key={size}
                  className="flex flex-col items-center gap-3"
                >
                  <Spinner size={size} decorative />

                  <Text variant="caption" tone="muted">
                    {size.toUpperCase()}
                  </Text>
                </div>
              ),
            )}
          </div>
        </div>
      </Stack>

      {/* Loading states */}

      <Stack gap="md">
        <Heading as="h3" variant="h4">
          Loading Experiences
        </Heading>

        <Grid columns="two">
          <div className={panelClass}>
            <BrandLoader size="lg" />
          </div>

          <div className={panelClass}>
            <LoadingState
              message="Loading developer resources..."
            />
          </div>
        </Grid>
      </Stack>

      {/* Skeletons */}

      <Stack gap="md">
        <Heading as="h3" variant="h4">
          Skeleton Placeholders
        </Heading>

        <div className={panelClass}>
          <div className="flex items-center gap-4">
            <Skeleton className="size-12 rounded-full" />

            <div className="flex-1 space-y-2">
              <Skeleton className="h-4 w-1/2" />
              <Skeleton className="h-3 w-3/4" />
            </div>
          </div>
        </div>

        <CardGridSkeleton count={3} />
      </Stack>

      {/* Progress */}

      <Stack gap="md">
        <Heading as="h3" variant="h4">
          Progress Indicators
        </Heading>

        <div className={panelClass}>
          <Stack gap="lg">
            <ProgressBar
              value={progress}
              label="Download progress"
            />

            <input
              type="range"
              min={0}
              max={100}
              value={progress}
              aria-label="Adjust demonstration progress"
              onChange={(event) =>
                setProgress(Number(event.target.value))
              }
              className="h-11 w-full accent-[var(--accent-text)]"
            />

            <ProgressBar
              value={100}
              label="Course completed"
              tone="success"
            />

            <ProgressBar
              value={85}
              label="Storage usage"
              tone="warning"
            />

            <ProgressBar
              value={42}
              label="Interrupted upload"
              tone="error"
            />
          </Stack>
        </div>
      </Stack>

      {/* Inline alerts */}

      <Stack gap="md">
        <Heading as="h3" variant="h4">
          Semantic Alerts
        </Heading>

        <InlineAlert
          tone="success"
          title="Operation successful"
          description="Your changes have been saved."
        />

        <InlineAlert
          tone="warning"
          title="Attention required"
          description="Your storage is approaching its limit."
        />

        <InlineAlert
          tone="error"
          title="Request failed"
          description="Please check your connection and try again."
        />

        {showAlert ? (
          <InlineAlert
            tone="info"
            title="New update available"
            description="Explore the latest ShankLabs improvements."
            onDismiss={() => setShowAlert(false)}
          />
        ) : (
          <Button
            variant="outline"
            onClick={() => setShowAlert(true)}
          >
            Restore alert
          </Button>
        )}
      </Stack>

      {/* Toast notifications */}

      <Stack gap="md">
        <Heading as="h3" variant="h4">
          Toast Notifications
        </Heading>

        <div className={panelClass}>
          <div className="flex flex-wrap gap-3">
            <Button
              variant="outline"
              onClick={() =>
                notify.success("Changes saved.")
              }
            >
              Success
            </Button>

            <Button
              variant="outline"
              onClick={() =>
                notify.error("Request failed.")
              }
            >
              Error
            </Button>

            <Button
              variant="outline"
              onClick={() =>
                notify.warning("Attention required.")
              }
            >
              Warning
            </Button>

            <Button
              variant="outline"
              onClick={() =>
                notify.info("New update available.")
              }
            >
              Information
            </Button>

            <Button onClick={simulatePromise}>
              Promise Toast
            </Button>

            <Button
              variant="ghost"
              onClick={() => notify.dismiss()}
            >
              Dismiss All
            </Button>
          </div>
        </div>
      </Stack>

      {/* Loading overlay */}

      <Stack gap="md">
        <Heading as="h3" variant="h4">
          Processing Overlay
        </Heading>

        <LoadingOverlay
          loading={processing}
          message="Saving your changes..."
          className="rounded-2xl"
        >
          <div className={panelClass}>
            <Stack gap="md">
              <Heading as="h4" variant="h5">
                Account Settings
              </Heading>

              <Text tone="muted">
                Simulated asynchronous operation.
              </Text>

              <Button onClick={simulateOperation}>
                Simulate Save
              </Button>
            </Stack>
          </div>
        </LoadingOverlay>
      </Stack>

      {/* Error recovery */}

      <Stack gap="md">
        <Heading as="h3" variant="h4">
          Error Recovery
        </Heading>

        {hasError ? (
          <ErrorState
            title="Unable to load projects."
            description="This is a simulated recoverable error."
            onRetry={() => {
              setHasError(false);
              notify.success("Content recovered.");
            }}
          />
        ) : (
          <div className={panelClass}>
            <Stack gap="md">
              <InlineAlert
                tone="success"
                title="Content recovered"
                description="The demonstration retry was successful."
              />

              <Button
                variant="outline"
                onClick={() => setHasError(true)}
              >
                Simulate Error Again
              </Button>
            </Stack>
          </div>
        )}
      </Stack>
    </Stack>
  );
}