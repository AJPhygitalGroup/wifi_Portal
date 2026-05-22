import "./globals.css";

export const metadata = {
  title: `Free WiFi — ${process.env.NEXT_PUBLIC_BUSINESS_NAME || "Connect here"}`,
  description: "Connect to free WiFi with a single click",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-mesh wifi-pattern">
        {children}
      </body>
    </html>
  );
}
