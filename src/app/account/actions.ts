"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

const TEXT = ["name", "gender", "studying", "sid", "unikey", "degree", "major", "residency"];

export async function saveProfile(form: FormData) {
  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  if (!data?.claims) redirect("/login");

  const value = (key: string) => String(form.get(key) ?? "").trim().slice(0, 100) || null;
  const year = (key: string) => {
    const n = Number(value(key));
    return Number.isInteger(n) && n >= 2000 && n <= 2100 ? n : null;
  };
  const handle = value("cf_handle")?.toLowerCase() ?? null;
  if (handle && !/^[a-z0-9_.-]{3,24}$/.test(handle)) redirect("/account?message=handle");

  const { data: saved, error } = await supabase.from("members").update({
    ...Object.fromEntries(TEXT.map((key) => [key, value(key)])),
    cf_handle: handle,
    commencing_year: year("commencing_year"),
    graduation_year: year("graduation_year"),
    is_subscribed: form.get("is_subscribed") === "on",
  }).eq("id", data.claims.sub).select("id");

  if (error || !saved?.length) redirect(`/account?message=${error?.code === "23505" ? "taken" : "failed"}`);
  revalidatePath("/account");
  redirect("/account?message=saved");
}

