"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { authClient, getErrorMessage } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { toast } from "sonner";

const organizationSchema = z.object({
  name: z.string("Organization name is required").min(1, "Organization name is required"),
  slug: z.string("Organization slug is required").min(1, "Organization slug is required").regex(/^[a-z0-9-]+$/, "Slug can only contain lowercase letters, numbers, and hyphens"),
});

type OrganizationData = z.infer<typeof organizationSchema>

export default function OnboardingPage() {
  const router = useRouter();
  const form = useForm<OrganizationData>({
    resolver: zodResolver(organizationSchema),
  });

  const onSubmit = async (data: OrganizationData) => {
    try {
      const result = await authClient.organization.create({
        name: data.name,
        slug: data.slug,
      });

      if (result.error) {
        toast.error(getErrorMessage(result.error?.code, "en") || "Something went wrong");
      }

      if (result.data) {
        toast.success("Organization created successfully!");

        router.push("/");
      }
    } catch (error) {
      console.error("Failed to create organization:", error);
    }
  };

  return (
    <main className="grid place-content-center h-screen bg-background">
      <Card className="w-sm">
        <CardHeader>
          <CardTitle
            className={cn(
              "text-xl leading-tighter font-semibold tracking-tight text-balance lg:leading-[1.1] lg:font-semibold xl:tracking-tighter"
            )}
          >Create your organization</CardTitle>

          <CardDescription>Create your organization to start taking control</CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="name"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="organization-name">Organization Name</FieldLabel>
                    <Input
                      {...field}
                      id="organization-name"
                      type="text"
                      placeholder="Acme Inc"
                      required
                      autoComplete="off"
                      aria-invalid={fieldState.invalid}
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Controller
                name="slug"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="organization-slug">Organization Slug</FieldLabel>
                    <Input
                      {...field}
                      id="organization-slug"
                      type="text"
                      placeholder="acme-inc"
                      required
                      autoComplete="off"
                      aria-invalid={fieldState.invalid}
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />

              <Field>
                <Button type="submit" disabled={form.formState.isSubmitting}>
                  Create Organization
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}
