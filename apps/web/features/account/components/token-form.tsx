"use client";

import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { FieldGroup, Field, FieldLabel, FieldError } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group";
import { Select, SelectItem, SelectTrigger, SelectValue, SelectContent } from "@/components/ui/select";
import { authClient, getErrorMessage } from "@/lib/auth-client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Copy } from "lucide-react";
import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";
import { revalidateMyPath } from "../actions";

const tokenSchema = z.object({
  name: z.string().min(1, "Name is required").max(50, "Name must be less than 50 characters"),
  duration: z.enum(["7d", "30d", "90d", "1y", "never"], { error: "Select an date" }),
});

type TokenData = z.infer<typeof tokenSchema>

function getExpiresInSeconds(duration: string): number | undefined {
  switch (duration) {
    case "7d":
      return 60 * 60 * 24 * 7; // 7 days
    case "30d":
      return 60 * 60 * 24 * 30; // 30 days
    case "90d":
      return 60 * 60 * 24 * 90; // 90 days
    case "1y":
      return 60 * 60 * 24 * 365; // 1 year
    case "never":
      return undefined; // Never expire
    default:
      return 60 * 60 * 24 * 30; // Default to 30 days
  }
}

export function TokenForm({ onSuccess }: {
  onSuccess: (token: {
    key: string;
    id: string;
    name: string | null;
    start: string | null;
    prefix: string | null;
    userId: string;
    refillInterval: number | null;
    refillAmount: number | null;
    updatedAt: Date;
  }) => void
}) {
  const form = useForm<TokenData>({
    resolver: zodResolver(tokenSchema),
    defaultValues: {
      name: "",
      duration: "30d",
    },
  });

  const onSubmit = async (data: TokenData) => {
    try {
      // Convert duration to seconds
      const expiresIn = getExpiresInSeconds(data.duration);

      const result = await authClient.apiKey.create({
        name: data.name,
        expiresIn,
      });

      if (result.error) {
        toast.error(getErrorMessage(result.error?.code, "en") || "Failed to create token");
        return;
      }

      if (result.data) {

        onSuccess(result.data)
      }
    } catch (error) {
      console.error("Failed to create token:", error);
      toast.error("Failed to create token");
    }
  };

  const durationOptions = [
    { value: "7d", label: "7 days" },
    { value: "30d", label: "30 days" },
    { value: "90d", label: "90 days" },
    { value: "1y", label: "1 year" },
    { value: "never", label: "Never expire" },
  ];

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <DialogTitle>New personal access token</DialogTitle>
      <div className="my-8">
        <FieldGroup>
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="token-name">Name</FieldLabel>
                <Input
                  {...field}
                  id="token-name"
                  type="text"
                  placeholder="My API Token"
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
            name="duration"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="token-duration">Duration</FieldLabel>
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger id="token-duration" aria-invalid={fieldState.invalid}>
                    <SelectValue placeholder="Select duration" />
                  </SelectTrigger>
                  <SelectContent>
                    {durationOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
        </FieldGroup>
      </div>
      <DialogFooter>
        <DialogClose asChild>
          <Button variant="outline" className="mr-auto">
            Close
          </Button>
        </DialogClose>
        <Button type="submit" disabled={form.formState.isSubmitting}>
          Create Token
        </Button>
      </DialogFooter>
    </form>
  )
}

export default function TokenDialog({ size, buttonText }: { size: "sm" | "default", buttonText: string }) {
  const [open, setOpen] = useState(false);
  const [openApiDialog, setOpenApiDialog] = useState(false);
  const [token, setToken] = useState<null | {
    key: string;
    id: string;
    name: string | null;
    start: string | null;
    prefix: string | null;
    userId: string;
    refillInterval: number | null;
    refillAmount: number | null;
    updatedAt: Date;
  }>(null)

  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button size={size}>{buttonText}</Button>
        </DialogTrigger>

        <DialogContent>
          <TokenForm onSuccess={(data) => {
            setToken(data)

            setOpen(false)

            setOpenApiDialog(true)
          }} />
        </DialogContent>
      </Dialog>

      <Dialog open={openApiDialog} onOpenChange={async (state) => {
        setOpenApiDialog(state)

        if (state === false) {
          await revalidateMyPath("/account/settings/tokens")
        }
      }}>

        <DialogContent>
          <DialogHeader>
            <DialogTitle>New personal access token</DialogTitle>
            <DialogDescription>
              Please copy your token and store it in a safe place.
              For security reasons <strong>we cannot show it again.</strong></DialogDescription>
          </DialogHeader>

          <div className="my-4">
            <Field>
              <InputGroup>
                <InputGroupInput value={`${token?.key.slice(0, 16)}****************`} disabled />
                <InputGroupAddon align="inline-end">
                  <Button variant="ghost" size="icon-sm" onClick={() => {
                    navigator?.clipboard?.writeText(token?.key ?? "")

                    toast.success("Token copied succesfully")
                  }}>
                    <Copy />
                  </Button>
                </InputGroupAddon>
              </InputGroup>
            </Field>
          </div>

          <DialogFooter>
            <DialogClose asChild>
              <Button>Done</Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
