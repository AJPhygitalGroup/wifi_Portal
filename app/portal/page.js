import { createClient } from "../../lib/supabase-server";
import { redirect } from "next/navigation";
import PortalClient from "./PortalClient";

export default async function PortalPage() {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  // If not authenticated, redirect to splash
  if (!user) {
    redirect("/");
  }

  const userData = {
    name: user.user_metadata?.full_name || user.user_metadata?.name || "Guest",
    email: user.email,
    avatar: user.user_metadata?.avatar_url || user.user_metadata?.picture || null,
    provider: user.app_metadata?.provider || "email",
  };

  return <PortalClient user={userData} />;
}
