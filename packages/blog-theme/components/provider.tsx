'use client';
import { StaticSearchDialog } from '@sayakm/fumadocs-shared';
import { RootProvider } from 'fumadocs-ui/provider/next';
import { type ReactNode } from 'react';

export function Provider({ children }: { children: ReactNode }) {
  return (
    <RootProvider search={{ SearchDialog: StaticSearchDialog }} theme={{ forcedTheme: 'dark', hotKey: false }}>
      {children}
    </RootProvider>
  );
}
