"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { authClient } from "@/lib/auth-client";

export function DisplayNameCard() {
  const { data } = authClient.useSession();
  const [displayName, setDisplayName] = useState(data?.user?.name || "");
  const [isLoading, setIsLoading] = useState(false);

  const handleSave = async () => {
    if (!displayName.trim()) return;
    
    setIsLoading(true);
    try {
      await authClient.updateUser({
        name: displayName.trim()
      });
    } catch (error) {
      console.error("Failed to update display name:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const hasChanges = displayName !== data?.user?.name;

  return (
    <Card>
      <CardHeader className="-mb-4">
        <CardTitle className="text-xl">Display name</CardTitle>
      </CardHeader>

      <CardContent className="space-y-4">
        <CardDescription className="text-foreground">
          Please enter your full name, or display name you are comfortable with.
        </CardDescription>
        <Field>
          <Input 
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            maxLength={48}
          />
        </Field>
      </CardContent>

      <Separator />
      <CardFooter>
        <CardDescription>
          Please use 48 characters at maximum.
        </CardDescription>

        <Button 
          className="ml-auto" 
          size="sm" 
          onClick={handleSave}
          disabled={!hasChanges || isLoading || !displayName.trim()}
        >
          {isLoading ? "Saving..." : "Save"}
        </Button>
      </CardFooter>
    </Card>
  );
}