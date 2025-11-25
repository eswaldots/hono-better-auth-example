"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { authClient, getErrorMessage } from "@/lib/auth-client";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function DeleteAccountCard() {
  const { data } = authClient.useSession();
  const [confirmationInput, setConfirmationInput] = useState("");
  const userName = data?.user?.name || "";

  const isConfirmed = confirmationInput.trim() === userName;


  const router = useRouter();
  return (
    <Card className="border-destructive/50">
      <CardHeader className="-mb-4">
        <CardTitle className="text-xl">Delete your account</CardTitle>
      </CardHeader>

      <CardContent className="mb-2">
        <CardDescription className="text-foreground">
          Permanently remove your Personal Account and all of its contents from the Vercel platform. This action is not reversible, so please continue with caution.
        </CardDescription>
      </CardContent>

      <Separator className="bg-destructive/50" />
      <CardFooter>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="destructive" className="ml-auto" size="sm">Delete Personal Account</Button>
          </DialogTrigger>

          <DialogContent>
            <DialogHeader>
              <DialogTitle>Delete personal account</DialogTitle>
            </DialogHeader>
            <div className="text-[0.80rem] space-y-6 my-4">
              <p>Are you sure you want to permanently delete your account <strong>{userName}?</strong></p>

              <p>
                Deleting your OrgFlow account is permanent and irreversible. This action will affect your entire account across all organizations and:
              </p>

              <ol className="list-decimal px-4">
                <li>
                  Remove your access to all projects and environments across all organizations.
                </li>
                <li>
                  Remove your account from every organization you are a member of.
                </li>
                <li>
                  Revoke access to any runners (we recommend deleting them beforehand).
                </li>
                <li>
                  Remove all authentication tokens, access keys, and personal preferences.
                </li>
              </ol>

              <Field>
                <FieldLabel className="text-[0.80rem] gap-1">
                  Type <strong>{userName}</strong> to confirm
                </FieldLabel>
                <Input
                  placeholder={userName}
                  value={confirmationInput}
                  onChange={(e) => setConfirmationInput(e.target.value)}
                />
              </Field>
            </div>

            <DialogFooter>
              <DialogClose className="mr-auto" asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>

              <Button variant={isConfirmed ? "destructive" : "secondary"} disabled={!isConfirmed} onClick={async () => {
                const { error } = await authClient.deleteUser()

                if (error) {
                  toast.error(getErrorMessage(error?.code, "en") ?? "Unexpected error deleting account")

                  return
                }

                router.push("/")

              }}>
                Delete account
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
