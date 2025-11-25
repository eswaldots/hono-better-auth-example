"use client";

import { DashboardHeaderHeading } from "@/components/layout/dashboard-header";
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useTheme } from "next-themes";

export default function Page() {
  const { theme, setTheme } = useTheme();
  return (
    <>
      <DashboardHeaderHeading>Preferences</DashboardHeaderHeading>

      <FieldGroup className="my-4 max-w-xl">
        <Field>
          <FieldLabel>Appearance</FieldLabel>
          <Select defaultValue={theme} onValueChange={setTheme}>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Select a theme" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Themes</SelectLabel>
                <SelectItem value="dark">
                  Dark
                </SelectItem>
                <SelectItem value="light">Light</SelectItem>
                <SelectItem value="system">System</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </Field>
      </FieldGroup>

    </>
  )
}
