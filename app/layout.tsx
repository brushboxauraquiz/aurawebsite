// /app/layout.tsx
import "./globals.css";
import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Aura Quiz",
  description: "Find your dopamine aura",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        className="
          min-h-dvh text-slate-800 selection:bg-fuchsia-200/60
          bg-[radial-gradient(60%_40%_at_50%_0%,#fff7ea_0%,transparent_60%),_linear-gradient(180deg,#ffffff_0%,#f5f7fb_60%,#eef2ff_100%)]
        "
      >
        {/* soft paper panel */}
        <div className="mx-auto max-w-5xl px-4 md:px-6 py-8 md:py-12">
          {children}
        </div>
      </body>
    </html>
  );
}