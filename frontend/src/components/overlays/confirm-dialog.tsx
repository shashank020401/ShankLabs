
"use client";

import { useRef, useState } from "react";

import {
  AlertCircle,
  LoaderCircle,
  ShieldAlert,
} from "lucide-react";

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export interface ConfirmDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;

  title: string;
  description: string;

  confirmLabel?: string;
  cancelLabel?: string;

  variant?: "default" | "destructive";

  onConfirm: () => void | Promise<void>;
}

export function ConfirmDialog({
  open,
  onOpenChange,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  variant = "default",
  onConfirm,
}: ConfirmDialogProps) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");

  const pendingRef = useRef(false);

  const destructive = variant === "destructive";

  const Icon = destructive
    ? ShieldAlert
    : AlertCircle;

  function handleOpenChange(nextOpen: boolean) {
    if (pendingRef.current) return;

    setError("");
    onOpenChange(nextOpen);
  }

  async function handleConfirm() {
    if (pendingRef.current) return;

    pendingRef.current = true;
    setPending(true);
    setError("");

    try {
      await onConfirm();

      onOpenChange(false);
    } catch {
      setError(
        "The action could not be completed. Please try again.",
      );
    } finally {
      pendingRef.current = false;
      setPending(false);
    }
  }

  return (
    <AlertDialog
      open={open}
      onOpenChange={handleOpenChange}
    >
      <AlertDialogContent
        aria-busy={pending}
        onEscapeKeyDown={(event) => {
          if (pendingRef.current) {
            event.preventDefault();
          }
        }}
      >
        <AlertDialogHeader>
          <div
            aria-hidden="true"
            className={cn(
              "mb-2 flex size-12",
              "items-center justify-center",
              "rounded-xl",

              destructive
                ? "bg-error-soft text-error"
                : "bg-accent-soft text-accent-text",
            )}
          >
            <Icon className="size-6" />
          </div>

          <AlertDialogTitle>
            {title}
          </AlertDialogTitle>

          <AlertDialogDescription>
            {description}
          </AlertDialogDescription>
        </AlertDialogHeader>

        {error && (
          <p
            role="alert"
            className="rounded-lg bg-error-soft p-3 text-sm text-error"
          >
            {error}
          </p>
        )}

        <AlertDialogFooter>
          <AlertDialogCancel disabled={pending}>
            {cancelLabel}
          </AlertDialogCancel>

          <Button
            type="button"
            variant={
              destructive
                ? "destructive"
                : "default"
            }
            disabled={pending}
            onClick={handleConfirm}
          >
            {pending && (
              <LoaderCircle
                aria-hidden="true"
                className="size-4 motion-safe:animate-spin"
              />
            )}

            {pending
              ? "Processing..."
              : confirmLabel}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
