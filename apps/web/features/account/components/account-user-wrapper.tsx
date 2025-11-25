"use server"

import { authClient } from "@/lib/auth-client";
import { headers } from "next/headers";
import { AccountUser } from "./account-user";

export default async function AccountUserWrapper() {
  const { data: sessions } = await authClient.multiSession.listDeviceSessions({
    fetchOptions: {
      headers: await headers()
    }
  });
  return (
    <AccountUser sessions={sessions} />
  )
}
