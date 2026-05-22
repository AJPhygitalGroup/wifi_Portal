import { createClient } from "../../../lib/supabase-server";
import { NextResponse } from "next/server";

// GET: Return WiFi password (only for authenticated users)
export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const action = searchParams.get("action");

  if (action === "get_password") {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    return NextResponse.json({
      password: process.env.WIFI_PASSWORD || "ask-the-staff",
    });
  }

  return NextResponse.json({ error: "Invalid action" }, { status: 400 });
}
