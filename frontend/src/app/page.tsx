
import { ThemeToggle } from "@/components/shared/theme-toggle";
import { ThemeSelector } from "@/components/shared/theme-selector";

export default function Home() {
  return (
    <main className="relative flex min-h-dvh flex-col items-center justify-center bg-background px-6 py-24 text-center">

      {/* Theme Toggle */}

      <div className="absolute top-6 right-6 sm:top-8 sm:right-8">
        <ThemeToggle />
      </div>

      {/* Welcome Content */}

      <div className="flex max-w-3xl flex-col items-center gap-6">

        <span className="inline-flex items-center gap-2 rounded-full border border-accent-text/20 bg-accent/5 px-4 py-2 text-xs font-semibold tracking-widest text-accent-text">
          <span
            aria-hidden="true"
            className="h-2 w-2 rounded-full bg-accent-text"
          />
          UNDER DEVELOPMENT
        </span>

        <h1 className="font-heading text-5xl font-extrabold tracking-tight text-accent-text sm:text-7xl md:text-8xl">
          ShankLabs.
        </h1>

        <p className="text-lg font-semibold text-foreground sm:text-2xl">
          Explore. Build. Learn. Innovate.
        </p>

        <p className="max-w-md text-sm leading-relaxed text-foreground-muted sm:text-base">
          A digital ecosystem for developers, creators, and learners.
          Something extraordinary is in the making.
        </p>

        <div
          aria-hidden="true"
          className="h-px w-24 bg-linear-to-r from-transparent via-accent-text to-transparent"
        />

        <p className="text-xs font-medium tracking-widest text-foreground-muted">
          PHASE 01 — PROJECT INITIALIZATION
        </p>

        {/* Temporary Theme Preference Selector */}

        <div className="mt-4">
          <ThemeSelector />
        </div>

      </div>
    </main>
  );
}
