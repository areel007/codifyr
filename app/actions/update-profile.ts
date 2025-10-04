"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function updateProfile(formData: FormData) {
  const supabase = await createClient();

  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) throw new Error("User not authenticated");

  const profileData = {
    id: user.id,
    first_name: (formData.get("firstName") as string)?.trim(),
    last_name: (formData.get("lastName") as string)?.trim(),
    bio: (formData.get("bio") as string)?.trim() || null,
    avatar_url: (formData.get("avatar_url") as string)?.trim() || null,
    phone: (formData.get("phone") as string)?.trim() || null,
    preferred_language:
      (formData.get("preferred_language") as string)?.trim() || null,
    timezone: (formData.get("timezone") as string)?.trim() || null,
    updated_at: new Date().toISOString(),
  };

  const { error: upsertError } = await supabase
    .from("profiles")
    .upsert(profileData, { onConflict: "id" });

  if (upsertError) throw new Error(upsertError.message);

  revalidatePath("/dashboard");
}
