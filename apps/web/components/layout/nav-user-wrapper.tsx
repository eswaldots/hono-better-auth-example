"use server"

import { authClient } from "@/lib/auth-client";
import { NavUser } from "./nav-user";
import { headers } from "next/headers";

export default async function NavUserWrapper() {
  const { data: sessions } = await authClient.multiSession.listDeviceSessions({
    fetchOptions: {
      headers: await headers()
    }
  });
  return (
    <NavUser sessions={sessions} />
  )
}
