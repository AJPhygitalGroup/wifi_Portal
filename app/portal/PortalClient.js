"use client";

import { useState } from "react";

const businessName = process.env.NEXT_PUBLIC_BUSINESS_NAME || "our place";
const wifiSSID = process.env.NEXT_PUBLIC_WIFI_SSID || "WiFi_Guests";
const promoText = process.env.NEXT_PUBLIC_PROMO_TEXT || "";
const promoCode = process.env.NEXT_PUBLIC_PROMO_CODE || "";

function CheckIcon() {
  return (
    <svg width="56" height="56" viewBox="0 0 64 64" fill="none">
      <circle cx="32" cy="32" r="32" fill="rgba(212,164,55,0.12)" />
      <circle cx="32" cy="32" r="22" fill="rgba(212,164,55,0.18)" />
      <path
        d="M20 33l8 8 16-16"
        stroke="#8B6A1C"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function CopyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" />
    </svg>
  );
}

function ScissorsIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C56F82" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="6" cy="6" r="3" />
      <circle cx="6" cy="18" r="3" />
      <line x1="20" y1="4" x2="8.12" y2="15.88" />
      <line x1="14.47" y1="14.48" x2="20" y2="20" />
      <line x1="8.12" y1="8.12" x2="12" y2="12" />
    </svg>
  );
}

export default function PortalClient({ user }) {
  const [copied, setCopied] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [password, setPassword] = useState("");

  const handleCopyPassword = async () => {
    try {
      const res = await fetch("/api/webhook?action=get_password");
      const data = await res.json();
      await navigator.clipboard.writeText(data.password);
      setPassword(data.password);
      setCopied(true);
      setShowPassword(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setShowPassword(true);
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(promoCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {}
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4 py-8">
      <div className="card-glass w-full max-w-sm rounded-3xl shadow-2xl border border-brand-200/40 overflow-hidden animate-fade-in">
        {/* Logo band (black) */}
        <div className="logo-band px-6 pt-6 pb-6">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/logo.jpg"
            alt={businessName}
            className="mx-auto w-full max-w-[180px] h-auto"
          />
        </div>

        {/* Success header */}
        <div className="px-8 pt-7 pb-4 text-center">
          <div className="flex justify-center mb-3">
            <CheckIcon />
          </div>
          <h1 className="font-display text-2xl text-gray-900 mb-1">
            You're in, {user.name.split(" ")[0]}!
          </h1>
          <p className="text-gray-500 text-sm">
            You can now connect to the WiFi
          </p>
        </div>

        {/* WiFi credentials card */}
        <div className="px-8 pb-4">
          <div className="bg-gradient-to-br from-brand-50 to-white rounded-2xl p-5 border border-brand-200">
            <div className="space-y-3">
              {/* SSID */}
              <div>
                <p className="text-xs font-semibold text-brand-700 uppercase tracking-wider mb-1">
                  WiFi Network
                </p>
                <p className="text-lg font-semibold text-gray-900">
                  {wifiSSID}
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-brand-300/50" />

              {/* Password */}
              <div>
                <p className="text-xs font-semibold text-brand-700 uppercase tracking-wider mb-1">
                  Password
                </p>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-lg font-mono font-semibold text-gray-900 tracking-wide">
                    {showPassword ? (password || "••••••••") : "Tap to reveal"}
                  </p>
                  <button
                    onClick={handleCopyPassword}
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                      copied
                        ? "bg-green-100 text-green-700"
                        : "bg-white text-brand-700 hover:bg-brand-100 border border-brand-300"
                    }`}
                  >
                    <CopyIcon />
                    {copied ? "Copied!" : "Copy"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Promo coupon */}
        {promoText && promoCode && (
          <div className="px-8 pb-4 animate-slide-up" style={{ animationDelay: "0.2s", opacity: 0 }}>
            <div className="relative bg-gradient-to-br from-accent-50 to-white rounded-2xl p-5 border-2 border-dashed border-accent-300 overflow-hidden">
              {/* Corner decoration */}
              <div className="absolute -top-2 -right-2 w-16 h-16 bg-accent-100 rounded-full opacity-50" />
              <div className="relative">
                <div className="flex items-start gap-3">
                  <div className="shrink-0 mt-0.5">
                    <ScissorsIcon />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-semibold text-gray-900 mb-2 leading-snug">
                      {promoText}
                    </p>
                    <div className="flex items-center gap-2">
                      <code className="bg-accent-100 text-accent-700 px-3 py-1 rounded-lg text-sm font-bold tracking-wider">
                        {promoCode}
                      </code>
                      <button
                        onClick={handleCopyCode}
                        className="text-xs text-accent-600 hover:text-accent-700 underline font-semibold"
                      >
                        {copiedCode ? "Copied!" : "Copy"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="px-8 pb-8 animate-slide-up" style={{ animationDelay: "0.4s", opacity: 0 }}>
          <div className="bg-gray-50 rounded-xl p-4">
            <p className="text-xs text-gray-500 leading-relaxed">
              <span className="font-semibold text-gray-700">Steps:</span>
              {" "}Go to WiFi Settings → Find "{wifiSSID}" → Paste the copied password → Done!
            </p>
          </div>
        </div>
      </div>

      <div
        className="mt-6 text-xs text-white/40 animate-fade-in"
        style={{ animationDelay: "0.6s", opacity: 0 }}
      >
        Thanks for visiting {businessName}
      </div>
    </main>
  );
}
