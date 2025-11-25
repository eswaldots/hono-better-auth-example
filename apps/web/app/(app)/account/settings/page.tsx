"use client";

import { DashboardHeaderHeading } from "@/components/layout/dashboard-header";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { authClient } from "@/lib/auth-client";
import { DeleteAccountCard } from "@/components/account/delete-account-card";
import { DisplayNameCard } from "@/components/account/display-name-card";

export default function Page() {
  const { data } = authClient.useSession();

  return (
    <>
      <DashboardHeaderHeading>Profile</DashboardHeaderHeading>


      <div className="my-8 space-y-8">
        <Card>
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <CardHeader>
                <CardTitle className="text-xl">Avatar</CardTitle>
              </CardHeader>

              <CardContent className="space-y-2">
                <CardDescription className="text-foreground">
                  This is your avatar.
                </CardDescription>
                <CardDescription className="text-foreground">
                  Click on the avatar to upload a custom one from your files.
                </CardDescription>
              </CardContent>
            </div>
            <div className="px-6">
              <Avatar className="size-20">
                <AvatarFallback className="text-4xl">{data?.user?.name?.charAt(0)}</AvatarFallback>
              </Avatar>
            </div>
          </div>

          <Separator />
          <CardFooter>
            <CardDescription>
              An avatar is optional but strongly recommended.
            </CardDescription>

          </CardFooter>
        </Card>

        <DisplayNameCard />

        <DeleteAccountCard />
      </div>
    </>
  )
}
