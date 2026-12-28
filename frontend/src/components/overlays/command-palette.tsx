
"use client";

import {
  useEffect,
  type ReactNode,
} from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandShortcut,
} from "@/components/ui/command";

export interface PaletteAction {
  id: string;
  label: string;
  icon?: ReactNode;
  keywords?: string[];
  shortcut?: string;
  disabled?: boolean;
  onSelect: () => void;
}

export interface PaletteGroup {
  id: string;
  label: string;
  actions: PaletteAction[];
}

export interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  groups: PaletteGroup[];
  enableShortcut?: boolean;
}

export function CommandPalette({
  open,
  onOpenChange,
  groups,
  enableShortcut = true,
}: CommandPaletteProps) {
  useEffect(() => {
    if (!enableShortcut) return;

    function handleKeyDown(
      event: KeyboardEvent,
    ) {
      if (
        event.defaultPrevented ||
        event.repeat ||
        event.isComposing
      ) {
        return;
      }

      const target = event.target;

      if (
        target instanceof HTMLElement &&
        (
          target.isContentEditable ||
          target.closest(
            "input, textarea, select",
          )
        )
      ) {
        return;
      }

      if (
        event.key.toLowerCase() === "k" &&
        (event.metaKey || event.ctrlKey) &&
        !event.altKey &&
        !event.shiftKey
      ) {
        event.preventDefault();
        onOpenChange(!open);
      }
    }

    document.addEventListener(
      "keydown",
      handleKeyDown,
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown,
      );
    };
  }, [
    enableShortcut,
    open,
    onOpenChange,
  ]);

  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
    >
      <DialogContent
        className="overflow-hidden p-0 sm:max-w-xl"
      >
        <DialogTitle className="sr-only">
          Command palette
        </DialogTitle>

        <DialogDescription className="sr-only">
          Search and select available actions.
        </DialogDescription>

        <Command className="rounded-dialog">
          <CommandInput
            placeholder="Search anything..."
            className="pr-12"
          />

          <CommandList className="p-2">
            <CommandEmpty>
              No commands found.
            </CommandEmpty>

            {groups.map((group) => (
              <CommandGroup
                key={group.id}
                heading={group.label}
              >
                {group.actions.map((action) => (
                  <CommandItem
                    key={action.id}
                    value={action.id}
                    keywords={[
                      action.label,
                      ...(action.keywords ?? []),
                    ]}
                    disabled={action.disabled}
                    onSelect={() => {
                      onOpenChange(false);
                      action.onSelect();
                    }}
                  >
                    {action.icon && (
                      <span
                        aria-hidden="true"
                        className="[&_svg]:size-4"
                      >
                        {action.icon}
                      </span>
                    )}

                    <span>
                      {action.label}
                    </span>

                    {action.shortcut && (
                      <CommandShortcut>
                        {action.shortcut}
                      </CommandShortcut>
                    )}
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>

          <div className="border-t border-border px-4 py-3 text-xs text-foreground-muted">
            ↑ ↓ Navigate · Enter to select · Esc to close
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
