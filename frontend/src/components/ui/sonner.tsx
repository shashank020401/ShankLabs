"use client";

import type { CSSProperties } from "react";

import {
  CheckCircle2,
  CircleAlert,
  Info,
  TriangleAlert,
} from "lucide-react";

import { useTheme } from "next-themes";

import {
  Toaster as Sonner,
  type ToasterProps,
} from "sonner";

import { Spinner } from "@/components/feedback/spinner";

function Toaster({
  ...props
}: ToasterProps) {
  const { resolvedTheme } = useTheme();

  return (
    <Sonner
      theme={
        resolvedTheme === "light"
          ? "light"
          : "dark"
      }
      position="bottom-right"
      duration={5000}
      visibleToasts={3}
      closeButton
      gap={12}
      offset={24}
      mobileOffset={16}
      icons={{
        success: <CheckCircle2 className="size-5 text-success" />,
        error: <CircleAlert className="size-5 text-error" />,
        warning: <TriangleAlert className="size-5 text-warning" />,
        info: <Info className="size-5 text-info" />,
        loading: <Spinner size="sm" decorative />,
      }}
      style={
        {
          "--normal-bg": "var(--surface)",
          "--normal-text": "var(--foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius-lg)",
          "--width": "var(--toast-width)",
          "--z-index": "var(--z-toast)",
        } as CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "font-sans shadow-shank-lg",
          title: "font-semibold",
          description: "!text-foreground-muted",
          actionButton:
            "!bg-brand-primary !text-brand-black",
          cancelButton:
            "!bg-surface-elevated !text-foreground",
        },
      }}
      {...props}
    />
  );
}

export { Toaster };
