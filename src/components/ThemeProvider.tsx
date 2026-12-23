'use client';

import * as React from 'react';
import { ThemeProvider as NextThemesProvider } from 'next-themes';

export function ThemeProvider({
  children,
  ...props
}: React.ComponentProps<typeof NextThemesProvider>) {
  return (
    <NextThemesProvider
      {...props}
      // React 19 warns when a client component emits an executable <script>;
      // marking it as a data block suppresses the warning while layout.tsx
      // handles pre-hydration theme initialization via next/script.
      scriptProps={{ ...props.scriptProps, type: 'application/json' }}
    >
      {children}
    </NextThemesProvider>
  );
}
