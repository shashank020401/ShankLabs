import { ArrowUpRight, Layers } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TokenPreview } from "@/components/dev/token-preview";
import { TypographyPreview } from "@/components/dev/typography-preview";
import { AnimationPreview } from "@/components/dev/animation-preview";
import { ButtonBadgePreview } from "@/components/dev/button-badge-preview";
import { FormPreview } from "@/components/dev/form-preview";
import { SurfacePreview } from "@/components/dev/surface-preview";
import { OverlayPreview } from "@/components/dev/overlay-preview";
import { FeedbackPreview } from "@/components/dev/feedback-preview";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { ThemeToggle } from "@/components/shared/theme-toggle";
import { ThemeSelector } from "@/components/shared/theme-selector";

export default function UITestPage() {
  return (
    <main className="min-h-dvh bg-background px-6 py-12 text-foreground sm:py-20">
      <div className="mx-auto max-w-4xl space-y-12">
        {/* Header */}

        <header className="flex items-start justify-between gap-4">
          <div className="space-y-3">
            <Badge>PHASE 02</Badge>

            <h1 className="font-heading text-4xl font-extrabold text-accent-text sm:text-5xl">
              ShankLabs UI
            </h1>

            <p className="text-sm text-foreground-muted sm:text-base">
              Design system integration test.
            </p>
          </div>

          <ThemeToggle />
        </header>

        {/* Theme Preferences */}

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Appearance</h2>

          <ThemeSelector />
        </section>

        {/* Button Variants */}

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Buttons</h2>

          <div className="flex flex-wrap items-center gap-3">
            <Button>Primary</Button>

            <Button variant="secondary">Secondary</Button>

            <Button variant="outline">Outline</Button>

            <Button variant="ghost">Ghost</Button>

            <Button variant="destructive">Destructive</Button>

            <Button variant="link">Link</Button>

            <Button disabled>Disabled</Button>

            <Button size="icon" aria-label="Open preview">
              <ArrowUpRight aria-hidden="true" />
            </Button>
          </div>
        </section>

        {/* Badge Variants */}

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Badges</h2>

          <div className="flex flex-wrap gap-3">
            <Badge>Featured</Badge>

            <Badge variant="secondary">TypeScript</Badge>

            <Badge variant="outline">Open Source</Badge>

            <Badge variant="destructive">Error</Badge>
          </div>
        </section>

        {/* Card */}

        <section className="space-y-4">
          <h2 className="text-2xl font-bold">Cards</h2>

          <Card className="max-w-sm">
            <CardHeader>
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Layers size={24} aria-hidden="true" />
              </div>

              <CardTitle>Component Foundation</CardTitle>

              <CardDescription>ShankLabs Design System</CardDescription>
            </CardHeader>

            <CardContent>
              <p className="text-sm leading-relaxed text-muted-foreground">
                A unified foundation for building accessible, beautiful and
                reusable interfaces.
              </p>
            </CardContent>

            <CardFooter>
              <Button className="w-full">
                Explore Components
                <ArrowUpRight aria-hidden="true" />
              </Button>
            </CardFooter>
          </Card>
        </section>
        {/* Expanded Design Tokens */}

        {/* Token Preview */}
        <div className="border-t border-border pt-12">
          <TokenPreview />
        </div>

        {/* Typography and Layout System */}

        <div className="border-t border-border pt-12">
          <TypographyPreview />
        </div>

        {/* Animation System */}

        <div className="border-t border-border pt-12">
          <AnimationPreview />
        </div>

        {/* Premium Buttons and Badges */}

        <div className="border-t border-border pt-12">
          <ButtonBadgePreview />
        </div>

        {/* Form Component System */}

        <div className="border-t border-border pt-12">
          <FormPreview />
        </div>

        {/* Surface Component System */}

        <div className="border-t border-border pt-12">
          <SurfacePreview />
        </div>

        {/* Overlay Component System */}

        <div className="border-t border-border pt-12">
          <OverlayPreview />
        </div>

        {/* Loading and Feedback System */}

        <div className="border-t border-border pt-12">
          <FeedbackPreview />
        </div>

        <footer className="border-t border-border pt-6 text-xs text-foreground-muted">
          ShankLabs — Internal UI integration test.
        </footer>
      </div>
    </main>
  );
}
