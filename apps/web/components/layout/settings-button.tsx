"use client";

import { SettingsIcon } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { SidebarMenuButton } from "../ui/sidebar";

export default function SettingsButton() {
  const { slug } = useParams();
  return (
    <SidebarMenuButton asChild>
      <Link href={`/${slug}/settings`}>
        <SettingsIcon />
        Settings
      </Link>
    </SidebarMenuButton>
  )
}
