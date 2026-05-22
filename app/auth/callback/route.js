import { createClient } from "../../../lib/supabase-server";
import { NextResponse } from "next/server";

export async function GET(request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");

  if (code) {
    const supabase = await createClient();

    // Exchange auth code for session
    const { data: { user }, error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error && user) {
      // Log visit to wifi_visits table
      try {
        await supabase.from("wifi_visits").insert({
          user_id: user.id,
          email: user.email,
          full_name: user.user_metadata?.full_name || user.user_metadata?.name || null,
          avatar_url: user.user_metadata?.avatar_url || user.user_metadata?.picture || null,
          provider: user.app_metadata?.provider || "unknown",
          user_agent: request.headers.get("user-agent") || null,
        });
      } catch (dbError) {
        console.error("Error logging visit:", dbError);
      }

      // Fire n8n webhook (non-blocking)
      const webhookUrl = process.env.N8N_WEBHOOK_URL;
      if (webhookUrl) {
        fetch(webhookUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            event: "new_wifi_login",
            timestamp: new Date().toISOString(),
            user: {
              id: user.id,
              email: user.email,
              name: user.user_metadata?.full_name || user.user_metadata?.name,
              avatar: user.user_metadata?.avatar_url || user.user_metadata?.picture,
              provider: user.app_metadata?.provider,
            },
          }),
        }).catch((err) => console.error("Webhook error:", err));
      }

      return NextResponse.redirect(`${origin}/portal`);
    }
  }

  // Auth failed - redirect back to splash
  return NextResponse.redirect(`${origin}/?error=auth_failed`);
}
