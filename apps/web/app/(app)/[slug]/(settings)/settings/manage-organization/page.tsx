"use client";

import { DashboardHeaderHeading } from "@/components/layout/dashboard-header";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { ItemContent, Item, ItemTitle, ItemDescription, ItemMedia } from "@/components/ui/item";
import { Spinner } from "@/components/ui/spinner";
import { authClient, getErrorMessage } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function Page() {
  const organization = authClient.useActiveOrganization();
  const [name, setName] = useState(organization?.data?.name ?? "");
  const [confirmationName, setConfirmationName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleDelete = async () => {
    if (!organization?.data?.id) return;

    setIsLoading(true)

    const { error } = await authClient.organization.delete({ organizationId: organization?.data?.id })

    if (error) {
      setIsLoading(false)
      toast.error(getErrorMessage(error?.code, "en") || "Something went wrong");

      return;
    }
    setIsLoading(false)


    organization.refetch();
    toast.success("Organization deleted succesfully");
    router.push("/")
  }

  return (
    <>
      <DashboardHeaderHeading>General</DashboardHeaderHeading>
      <section className="my-4 space-y-8">
        <FieldGroup>
          <div className="grid gap-4">
            <Field>
              <FieldLabel>Display name</FieldLabel>
              <Input value={name} onChange={(e) => setName(e.target.value)} />
            </Field>
            <Button className="w-fit" variant="outline" onClick={async () => {

              const { error } = await authClient.organization.update({
                data: {
                  name
                }
              })

              if (error) {
                toast.error(getErrorMessage(error?.code, "en") || "Something went wrong")

                return
              }

              toast.success("Name updated succesfully")
            }}>Update</Button>
          </div>

        </FieldGroup>

        <div>
          <header className="gap-1 grid">
            <h1 className="text-primary leading-tighter text-xl font-medium tracking-tight text-balance lg:leading-[1.1] lg:font-semibold xl:tracking-tighter"
            >Delete organization</h1>
            <p className="text-muted-foreground text-sm">This will delete this organization, including members and all their resources.</p>
          </header >


          <Dialog>
            <DialogTrigger asChild>
              <Button variant="destructive" className="my-4">
                Delete organization
              </Button>
            </DialogTrigger>

            <DialogContent>
              <DialogHeader>
                <DialogTitle>Delete organization</DialogTitle>
              </DialogHeader>
              <div className="my-4 space-y-4">
                <Item variant="muted" size="sm">
                  <ItemMedia variant="image">
                    <Avatar>
                      <AvatarFallback>
                        {organization?.data?.name?.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                  </ItemMedia>
                  <ItemContent>
                    <ItemTitle>{organization?.data?.name}</ItemTitle>
                    <ItemDescription>
                      {organization?.data?.members.length} {organization?.data?.members?.length && organization?.data?.members?.length <= 1 ? "member" : "members"}
                    </ItemDescription>
                  </ItemContent>
                </Item>

                <Field>
                  <FieldLabel className="text-sm font-normal gap-1">
                    Type <strong>{organization?.data?.name}</strong> to confirm
                  </FieldLabel>
                  <Input placeholder={organization?.data?.name} value={confirmationName} onChange={(e) => setConfirmationName(e.target.value)} />
                </Field>
              </div>

              <DialogFooter>

                <DialogClose asChild>
                  <Button variant="ghost" className="mr-auto">Cancel</Button>
                </DialogClose>

                <Button variant="destructive" disabled={(confirmationName !== organization?.data?.name) || isLoading}
                  onClick={handleDelete}
                >
                  {isLoading && <Spinner />}
                  Yes, delete
                </Button>
              </DialogFooter>

            </DialogContent>

          </Dialog>
        </div>
      </section>

    </ >
  )
}
