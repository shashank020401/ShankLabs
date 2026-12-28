
"use client";

import { useState } from "react";
import { Mail, UserRound } from "lucide-react";

import {
  Controller,
  useForm,
  useWatch,
} from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

import {
  RadioGroup,
  RadioGroupItem,
} from "@/components/ui/radio-group";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  FormField,
  InputWithIcon,
  PasswordInput,
  SearchInput,
  CharacterCounter,
  CheckboxField,
  SwitchField,
} from "@/components/forms";

import { ActionButton } from "@/components/shared/action-button";
import { SectionHeading } from "@/components/shared/section-heading";

import { Heading, Text } from "@/components/typography";
import { Grid, Stack } from "@/components/layout";

import {
  demoFormSchema,
  type DemoFormValues,
} from "@/lib/validations/demo-form";

const DEFAULT_VALUES: DemoFormValues = {
  fullName: "",
  email: "",
  password: "",
  interest: "web-development",
  experience: "beginner",
  bio: "",
  notifications: true,
  acceptedTerms: false,
};

const experienceOptions = [
  { value: "beginner", label: "Beginner" },
  { value: "intermediate", label: "Intermediate" },
  { value: "advanced", label: "Advanced" },
] as const;

export function FormPreview() {
  const [search, setSearch] = useState("");
  const [feedback, setFeedback] = useState("");

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<DemoFormValues>({
    resolver: zodResolver(demoFormSchema),
    defaultValues: DEFAULT_VALUES,
    mode: "onTouched",
  });

  const bio = useWatch({
    control,
    name: "bio",
  });

  async function onSubmit() {
    setFeedback("Validating demonstration...");

    await new Promise<void>((resolve) => {
      setTimeout(resolve, 1000);
    });

    reset();

    setFeedback(
      "Demonstration completed. No information was stored or transmitted.",
    );
  }

  return (
    <Stack gap="xl">
      <SectionHeading
        eyebrow="Form System"
        title="Designed for simplicity."
        description="Accessible controls, consistent interaction states and schema-based validation."
      />

      {/* Input states */}

      <section className="space-y-4">
        <Heading as="h3" variant="h3">
          Input States
        </Heading>

        <Grid columns="two">
          <FormField label="Default input">
            {(fieldProps) => (
              <Input
                {...fieldProps}
                placeholder="Enter text"
              />
            )}
          </FormField>

          <FormField label="Disabled input">
            {(fieldProps) => (
              <Input
                {...fieldProps}
                disabled
                placeholder="Unavailable"
              />
            )}
          </FormField>

          <FormField
            label="Invalid input"
            error="Please enter a valid value."
          >
            {(fieldProps) => (
              <Input
                {...fieldProps}
                defaultValue="Invalid value"
              />
            )}
          </FormField>

          <FormField label="Read-only input">
            {(fieldProps) => (
              <Input
                {...fieldProps}
                readOnly
                defaultValue="ShankLabs"
              />
            )}
          </FormField>
        </Grid>
      </section>

      {/* Search */}

      <section className="space-y-4">
        <Heading as="h3" variant="h3">
          Search Input
        </Heading>

        <FormField label="Search projects">
          {(fieldProps) => (
            <SearchInput
              {...fieldProps}
              value={search}
              onValueChange={setSearch}
              placeholder="Search projects..."
            />
          )}
        </FormField>

        <Text variant="body-sm" tone="muted">
          Search value: {search || "Empty"}
        </Text>
      </section>

      {/* Validation demonstration */}

      <section className="space-y-4">
        <Heading as="h3" variant="h3">
          Form Validation
        </Heading>

        <Text variant="body-sm" tone="muted">
          Use fictional information only.
          This form does not create an account.
        </Text>

        <form
          noValidate
          autoComplete="off"
          onSubmit={handleSubmit(
            onSubmit,
            () => setFeedback(
              "Please review the highlighted fields.",
            ),
          )}
          className="rounded-2xl border border-border bg-surface p-4 sm:p-6"
        >
          <Stack gap="lg">
            <Grid columns="two">
              <FormField
                label="Full name"
                required
                error={errors.fullName?.message}
              >
                {(fieldProps) => (
                  <InputWithIcon
                    {...fieldProps}
                    {...register("fullName")}
                    leadingIcon={<UserRound />}
                    placeholder="Sample Developer"
                    autoComplete="off"
                    required
                  />
                )}
              </FormField>

              <FormField
                label="Email address"
                required
                error={errors.email?.message}
              >
                {(fieldProps) => (
                  <InputWithIcon
                    {...fieldProps}
                    {...register("email")}
                    leadingIcon={<Mail />}
                    type="email"
                    placeholder="developer@example.com"
                    autoComplete="off"
                    required
                  />
                )}
              </FormField>
            </Grid>

            <FormField
              label="Sample password"
              required
              description="Use a fictional password with at least 12 characters."
              error={errors.password?.message}
            >
              {(fieldProps) => (
                <PasswordInput
                  {...fieldProps}
                  {...register("password")}
                  autoComplete="new-password"
                  maxLength={128}
                  required
                />
              )}
            </FormField>

            {/* Select */}

            <Controller
              name="interest"
              control={control}
              render={({ field }) => (
                <FormField
                  label="Area of interest"
                  required
                  error={errors.interest?.message}
                >
                  {(fieldProps) => (
                    <Select
                      name={field.name}
                      value={field.value}
                      onValueChange={field.onChange}
                      required
                    >
                      <SelectTrigger
                        {...fieldProps}
                        ref={field.ref}
                        onBlur={field.onBlur}
                      >
                        <SelectValue placeholder="Select an interest" />
                      </SelectTrigger>

                      <SelectContent>
                        <SelectItem value="web-development">
                          Web development
                        </SelectItem>

                        <SelectItem value="artificial-intelligence">
                          Artificial intelligence
                        </SelectItem>

                        <SelectItem value="software-engineering">
                          Software engineering
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                </FormField>
              )}
            />

            {/* Radio group */}

            <fieldset className="grid gap-2">
              <legend className="mb-2 text-sm font-semibold">
                Experience level
              </legend>

              <Controller
                name="experience"
                control={control}
                render={({ field }) => (
                  <RadioGroup
                    name={field.name}
                    value={field.value}
                    onValueChange={field.onChange}
                    aria-label="Experience level"
                    aria-invalid={
                      Boolean(errors.experience) || undefined
                    }
                    aria-describedby={
                      errors.experience
                        ? "demo-experience-error"
                        : undefined
                    }
                    onBlur={field.onBlur}
                  >
                    {experienceOptions.map(
                      ({ value, label }, index) => (
                        <div
                          key={value}
                          className="flex min-h-target items-center gap-3"
                        >
                          <RadioGroupItem
                            id={`demo-experience-${value}`}
                            value={value}
                            ref={
                              index === 0
                                ? field.ref
                                : undefined
                            }
                          />

                          <Label
                            htmlFor={`demo-experience-${value}`}
                            className="flex min-h-target flex-1 cursor-pointer items-center"
                          >
                            {label}
                          </Label>
                        </div>
                      ),
                    )}
                  </RadioGroup>
                )}
              />

              {errors.experience && (
                <p
                  id="demo-experience-error"
                  className="text-xs text-error"
                >
                  {errors.experience.message}
                </p>
              )}
            </fieldset>

            {/* Biography */}

            <FormField
              id="demo-bio"
              label="Biography"
              error={errors.bio?.message}
            >
              {(fieldProps) => (
                <Textarea
                  {...fieldProps}
                  {...register("bio")}
                  aria-describedby={[
                    fieldProps["aria-describedby"],
                    "demo-bio-counter",
                  ].filter(Boolean).join(" ")}
                  placeholder="Tell us about yourself..."
                  maxLength={200}
                />
              )}
            </FormField>

            <CharacterCounter
              id="demo-bio-counter"
              value={bio ?? ""}
              maxLength={200}
            />

            {/* Switch */}

            <Controller
              name="notifications"
              control={control}
              render={({ field }) => (
                <SwitchField
                  ref={field.ref}
                  name={field.name}
                  label="Email notifications"
                  description="Receive important account updates."
                  checked={field.value}
                  onCheckedChange={field.onChange}
                  onBlur={field.onBlur}
                />
              )}
            />

            {/* Checkbox */}

            <Controller
              name="acceptedTerms"
              control={control}
              render={({ field }) => (
                <div className="space-y-1">
                  <CheckboxField
                    ref={field.ref}
                    name={field.name}
                    label="I accept the demonstration terms."
                    checked={field.value}
                    onCheckedChange={(checked) =>
                      field.onChange(checked === true)
                    }
                    onBlur={field.onBlur}
                    aria-required="true"
                    aria-invalid={
                      Boolean(errors.acceptedTerms) || undefined
                    }
                    aria-describedby={
                      errors.acceptedTerms
                        ? "demo-terms-error"
                        : undefined
                    }
                  />

                  {errors.acceptedTerms && (
                    <p
                      id="demo-terms-error"
                      className="text-xs text-error"
                    >
                      {errors.acceptedTerms.message}
                    </p>
                  )}
                </div>
              )}
            />

            {/* Actions */}

            <div className="flex flex-wrap gap-3">
              <ActionButton
                type="submit"
                loading={isSubmitting}
                loadingText="Validating..."
              >
                Validate Demo
              </ActionButton>

              <ActionButton
                type="button"
                variant="outline"
                disabled={isSubmitting}
                onClick={() => {
                  reset();
                  setFeedback("");
                }}
              >
                Reset Form
              </ActionButton>
            </div>

            <p
              role="status"
              aria-live="polite"
              className="min-h-6 text-sm text-foreground-muted"
            >
              {feedback}
            </p>
          </Stack>
        </form>
      </section>
    </Stack>
  );
}
