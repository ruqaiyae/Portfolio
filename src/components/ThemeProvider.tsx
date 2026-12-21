"use client";
// "use client" means this code runs in the visitor's browser, not only on
// the server, because it needs to remember the visitor's light/dark choice.

import { ThemeProvider as NextThemesProvider } from "next-themes";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class" // adds class="dark" to <html> in dark mode
      defaultTheme="light" // light first, as in your design guide
      enableSystem={false}
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
