"use client";

import { SessionProvider } from "next-auth/react";

/**
 * Wraps your entire app with NextAuth SessionProvider
 * so authentication state is available everywhere.
 */
export function Providers({ children }) {
  return <SessionProvider>{children}</SessionProvider>;
}
