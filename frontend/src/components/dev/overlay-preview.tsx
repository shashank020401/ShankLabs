
"use client";

import { useState } from "react";

import {
  Code2,
  Command as CommandIcon,
  Download,
  FolderOpen,
  GraduationCap,
  Info,
  Settings,
  Trash2,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from "@/components/ui/dialog";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";

import {
  CommandPalette,
  ConfirmDialog,
  ResponsiveDialog,
  type PaletteGroup,
} from "@/components/overlays";

import { Surface } from "@/components/surfaces";
import { Grid, Stack } from "@/components/layout";
import { Heading, Text } from "@/components/typography";

import { SectionHeading } from
  "@/components/shared/section-heading";

export function OverlayPreview() {
  const [confirmOpen, setConfirmOpen] =
    useState(false);

  const [responsiveOpen, setResponsiveOpen] =
    useState(false);

  const [paletteOpen, setPaletteOpen] =
    useState(false);

  const [feedback, setFeedback] =
    useState("");

  const [simulateFailure, setSimulateFailure] =
    useState(false);

  const groups: PaletteGroup[] = [
    {
      id: "navigation",
      label: "Quick Navigation",
      actions: [
        {
          id: "projects",
          label: "Explore Projects",
          icon: <Code2 />,
          keywords: ["development", "code"],
          onSelect: () =>
            setFeedback("Projects selected."),
        },
        {
          id: "courses",
          label: "Browse Courses",
          icon: <GraduationCap />,
          keywords: ["learning", "education"],
          onSelect: () =>
            setFeedback("Courses selected."),
        },
        {
          id: "downloads",
          label: "My Downloads",
          icon: <Download />,
          keywords: ["files", "resources"],
          onSelect: () =>
            setFeedback("Downloads selected."),
        },
      ],
    },
    {
      id: "account",
      label: "Account",
      actions: [
        {
          id: "settings",
          label: "Open Settings",
          icon: <Settings />,
          onSelect: () =>
            setFeedback("Settings selected."),
        },
      ],
    },
  ];

  async function simulateConfirmation() {
    await new Promise<void>((resolve) => {
      window.setTimeout(resolve, 1200);
    });

    if (simulateFailure) {
      throw new Error("Demonstration failure");
    }

    setFeedback(
      "Confirmation completed successfully.",
    );
  }

  return (
    <Stack gap="xl">
      <SectionHeading
        eyebrow="Overlay System"
        title="Interaction without friction."
        description="Accessible dialogs, contextual menus and keyboard-driven experiences."
      />

      <Grid columns="three">
        <Surface>
          <Stack gap="md">
            <Heading as="h3" variant="h5">
              Dialog
            </Heading>

            <Text variant="body-sm" tone="muted">
              Focused content and modal interactions.
            </Text>

            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">
                  Open Dialog
                </Button>
              </DialogTrigger>

              <DialogContent>
                <DialogHeader className="pr-8">
                  <DialogTitle>
                    Project Preview
                  </DialogTitle>

                  <DialogDescription>
                    Explore the ShankLabs
                    project preview experience.
                  </DialogDescription>
                </DialogHeader>

                <Surface variant="subtle">
                  <FolderOpen
                    aria-hidden="true"
                    className="mb-3 size-8 text-accent-text"
                  />

                  <Heading as="h3" variant="h5">
                    Sample Project
                  </Heading>

                  <Text
                    variant="body-sm"
                    tone="muted"
                  >
                    Fictional content for
                    component testing.
                  </Text>
                </Surface>

                <DialogFooter>
                  <DialogClose asChild>
                    <Button variant="outline">
                      Cancel
                    </Button>
                  </DialogClose>

                  <DialogClose asChild>
                    <Button
                      onClick={() =>
                        setFeedback(
                          "Project preview selected.",
                        )
                      }
                    >
                      Continue
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </Stack>
        </Surface>

        <Surface>
          <Stack gap="md">
            <Heading as="h3" variant="h5">
              Confirmation
            </Heading>

            <Text variant="body-sm" tone="muted">
              Async actions with error handling.
            </Text>

            <label className="flex min-h-11 items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={simulateFailure}
                onChange={(event) =>
                  setSimulateFailure(
                    event.target.checked,
                  )
                }
              />

              Simulate failure
            </label>

            <Button
              variant="destructive"
              onClick={() => setConfirmOpen(true)}
            >
              <Trash2 aria-hidden="true" />
              Test Delete
            </Button>

            <ConfirmDialog
              open={confirmOpen}
              onOpenChange={setConfirmOpen}
              title="Delete sample project?"
              description="This is a demonstration. No real project or data will be deleted."
              confirmLabel="Delete project"
              variant="destructive"
              onConfirm={simulateConfirmation}
            />
          </Stack>
        </Surface>

        <Surface>
          <Stack gap="md">
            <Heading as="h3" variant="h5">
              Sheet
            </Heading>

            <Text variant="body-sm" tone="muted">
              Side panels and mobile navigation.
            </Text>

            <Sheet>
              <SheetTrigger asChild>
                <Button variant="outline">
                  Open Sheet
                </Button>
              </SheetTrigger>

              <SheetContent side="right">
                <SheetHeader>
                  <SheetTitle>
                    Navigation Preview
                  </SheetTitle>

                  <SheetDescription>
                    Future ShankLabs navigation.
                  </SheetDescription>
                </SheetHeader>

                <div className="space-y-3 px-4">
                  {[
                    "Home",
                    "Projects",
                    "Courses",
                    "Resources",
                  ].map((item) => (
                    <Button
                      key={item}
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() =>
                        setFeedback(
                          `${item} selected.`,
                        )
                      }
                    >
                      {item}
                    </Button>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </Stack>
        </Surface>

        <Surface>
          <Stack gap="md">
            <Heading as="h3" variant="h5">
              Dropdown Menu
            </Heading>

            <Text variant="body-sm" tone="muted">
              Contextual actions and settings.
            </Text>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline">
                  <UserRound aria-hidden="true" />
                  My Account
                </Button>
              </DropdownMenuTrigger>

              <DropdownMenuContent align="start">
                <DropdownMenuLabel>
                  Demo Account
                </DropdownMenuLabel>

                <DropdownMenuSeparator />

                <DropdownMenuItem
                  onSelect={() =>
                    setFeedback("Profile selected.")
                  }
                >
                  <UserRound aria-hidden="true" />
                  Profile
                </DropdownMenuItem>

                <DropdownMenuItem
                  onSelect={() =>
                    setFeedback("Settings selected.")
                  }
                >
                  <Settings aria-hidden="true" />
                  Settings
                </DropdownMenuItem>

                <DropdownMenuItem
                  onSelect={() =>
                    setFeedback("Downloads selected.")
                  }
                >
                  <Download aria-hidden="true" />
                  Downloads
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </Stack>
        </Surface>

        <Surface>
          <Stack gap="md">
            <Heading as="h3" variant="h5">
              Popover
            </Heading>

            <Text variant="body-sm" tone="muted">
              Small contextual information panels.
            </Text>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline">
                  Open Popover
                </Button>
              </PopoverTrigger>

              <PopoverContent>
                <Stack gap="sm">
                  <Heading as="h4" variant="h5">
                    Quick Settings
                  </Heading>

                  <Text
                    variant="body-sm"
                    tone="muted"
                  >
                    Contextual controls will
                    appear here.
                  </Text>

                  <Button
                    variant="secondary"
                    onClick={() =>
                      setFeedback(
                        "Popover action selected.",
                      )
                    }
                  >
                    Test Action
                  </Button>
                </Stack>
              </PopoverContent>
            </Popover>
          </Stack>
        </Surface>

        <Surface>
          <Stack gap="md">
            <Heading as="h3" variant="h5">
              Tooltip
            </Heading>

            <Text variant="body-sm" tone="muted">
              Hover or focus for additional context.
            </Text>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  aria-label="Component information"
                  className="size-11"
                  onClick={() =>
                    setFeedback(
                      "Tooltip trigger selected.",
                    )
                  }
                >
                  <Info aria-hidden="true" />
                </Button>
              </TooltipTrigger>

              <TooltipContent>
                ShankLabs overlay information
              </TooltipContent>
            </Tooltip>
          </Stack>
        </Surface>

        <Surface>
          <Stack gap="md">
            <Heading as="h3" variant="h5">
              Responsive Dialog
            </Heading>

            <Text variant="body-sm" tone="muted">
              Desktop modal and mobile bottom sheet.
            </Text>

            <Button
              variant="outline"
              onClick={() => setResponsiveOpen(true)}
            >
              Open Responsive Dialog
            </Button>

            <ResponsiveDialog
              open={responsiveOpen}
              onOpenChange={setResponsiveOpen}
              title="Responsive Experience"
              description="Resize the viewport to test the desktop and mobile presentation."
              footer={
                <Button
                  onClick={() =>
                    setResponsiveOpen(false)
                  }
                >
                  Done
                </Button>
              }
            >
              <Surface variant="subtle">
                <Text>
                  Responsive overlay content.
                </Text>
              </Surface>
            </ResponsiveDialog>
          </Stack>
        </Surface>

        <Surface>
          <Stack gap="md">
            <Heading as="h3" variant="h5">
              Command Palette
            </Heading>

            <Text variant="body-sm" tone="muted">
              Search actions or press Ctrl + K.
            </Text>

            <Button
              variant="outline"
              onClick={() => setPaletteOpen(true)}
            >
              <CommandIcon aria-hidden="true" />
              Open Commands
            </Button>

            <CommandPalette
              open={paletteOpen}
              onOpenChange={setPaletteOpen}
              groups={groups}
            />
          </Stack>
        </Surface>
      </Grid>

      <Surface variant="subtle" padding="compact">
        <p
          role="status"
          className="min-h-6 text-sm text-foreground-muted"
        >
          {feedback || "Awaiting demonstration action."}
        </p>
      </Surface>
    </Stack>
  );
}
