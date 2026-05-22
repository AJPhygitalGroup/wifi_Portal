"use client";

import { createClient } from "../lib/supabase-browser";

const businessName = process.env.NEXT_PUBLIC_BUSINESS_NAME || "our place";

function GoogleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" fill="#4285F4" />
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="#1877F2">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

export default function SplashPage() {
  const handleLogin = async (provider) => {
    const supabase = createClient();
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });
    if (error) console.error("OAuth error:", error.message);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      {/* Card principal */}
      <div className="card-glass w-full max-w-sm rounded-3xl shadow-2xl border border-brand-200/40 overflow-hidden animate-fade-in">
        {/* Logo band (black) */}
        <div className="logo-band px-6 pt-8 pb-7">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.jpg"
            alt={businessName}
            className="mx-auto w-full max-w-[260px] h-auto animate-float"
          />
        </div>

        {/* Welcome */}
        <div className="px-8 pt-7 pb-5 text-center">
          <h1 className="font-display text-3xl text-gray-900 mb-2">
            Free WiFi
          </h1>
          <p className="text-gray-500 text-sm leading-relaxed">
            Welcome to <span className="font-semibold text-brand-700">{businessName}</span>.
            <br />Connect in one click to start browsing.
          </p>
        </div>

        {/* Divider */}
        <div className="px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-brand-300 to-transparent" />
        </div>

        {/* OAuth Buttons */}
        <div className="px-8 py-7 space-y-3">
          <button
            onClick={() => handleLogin("google")}
            className="btn-oauth bg-white border border-gray-200 text-gray-700 hover:border-brand-300 hover:bg-brand-50"
          >
            <GoogleIcon />
            Continue with Google
          </button>

          <button
            onClick={() => handleLogin("facebook")}
            className="btn-oauth bg-[#1877F2] text-white hover:bg-[#166FE5]"
          >
            <FacebookIcon />
            Continue with Facebook
          </button>
        </div>

        {/* Footer */}
        <div className="px-8 pb-8">
          <p className="text-xs text-gray-400 text-center leading-relaxed">
            By connecting you agree to receive offers and promotions from {businessName}.
            You can unsubscribe at any time.
          </p>
        </div>
      </div>

      {/* Powered by badge */}
      <div
        className="mt-6 text-xs text-white/40 animate-fade-in"
        style={{ animationDelay: "0.3s", opacity: 0 }}
      >
        Powered by A&J Phygital Group
      </div>
    </main>
  );
}
