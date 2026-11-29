import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { DocentiClient } from "@/components/docenti/DocentiClient";

export const dynamic = "force-dynamic";

export default async function DocentiPage() {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    redirect("/login");
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  return <DocentiClient userEmail={user.email ?? "Docente"} />;
}
