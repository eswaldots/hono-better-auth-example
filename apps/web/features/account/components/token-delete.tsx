"use client";

import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Item, ItemContent, ItemDescription, ItemTitle } from "@/components/ui/item";
import { authClient, getErrorMessage } from "@/lib/auth-client";
import { TrashIcon } from "lucide-react";
import { toast } from "sonner";
import { revalidateMyPath } from "../actions";

export default function TokenDelete({ token }: { token: { name?: string | null, expiresAt?: Date | null, id: string } }) {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="ghost" className="group">
          <TrashIcon className="group-hover:text-destructive transition-colors" />
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete personal access token</AlertDialogTitle>
          <AlertDialogDescription>Once this token is removed, applications or scripts will lose access to the OrgFlow API. This action cannot be undone</AlertDialogDescription>
        </AlertDialogHeader>

        <div className="my-4">
          <Item variant="muted">
            <ItemContent>
              <ItemTitle>{token?.name}</ItemTitle>
              <ItemDescription>Expires {token?.expiresAt?.toLocaleDateString() ?? "Never expires"}</ItemDescription>
            </ItemContent>
          </Item>
        </div>

        <AlertDialogFooter>
          <AlertDialogCancel asChild>
            <Button className="mr-auto" variant="ghost">
              Cancel
            </Button>
          </AlertDialogCancel>

          <AlertDialogAction className="bg-destructive text-foreground hover:bg-destructive/80" onClick={async () => {
            const { error } = await authClient.apiKey.delete({
              keyId: token?.id
            })

            if (error) {
              toast.error(getErrorMessage(error?.code, "en") ?? "Unexpected error deleting personal access token")
              return
            }

            toast.success("Personal access token deleted successfully")

            await revalidateMyPath("/account/settings/tokens")

            return

          }}>
            Yes, delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
