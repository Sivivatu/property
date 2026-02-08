import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";

import { AppProviders } from "@/components/providers/app-providers";
import { getPostHogBootstrap } from "@/lib/analytics/posthog-server";
import { getOptionalAuthState } from "@/lib/auth/clerk";
import "./globals.css";

export const metadata: Metadata = {
  title: "UK Property Pulse",
  description: "Dark-first portfolio intelligence platform for UK property investors and asset managers."
};

export default async function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  const authState = await getOptionalAuthState();
  const posthogBootstrap = await getPostHogBootstrap(authState.userId ?? "anonymous");

  const app = <AppProviders posthogBootstrap={posthogBootstrap}>{children}</AppProviders>;

  return (
    <html lang="en-GB">
      <body>{authState.isClerkConfigured ? <ClerkProvider>{app}</ClerkProvider> : app}</body>
    </html>
  );
}
