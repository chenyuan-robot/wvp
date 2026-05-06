import '@mantine/core/styles.css';
import './globals.scss';

import { ColorSchemeScript, MantineProvider, mantineHtmlProps } from '@mantine/core';
import type { Metadata } from 'next';
import { Toaster } from 'react-hot-toast';
import { AppShell } from '@/components/AppShell';

export const metadata: Metadata = {
  title: 'WVP 视频平台',
  description: 'WVP admin migrated to Next.js, React, Mantine and Zustand.',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" {...mantineHtmlProps}>
      <head>
        <ColorSchemeScript defaultColorScheme="light" />
      </head>
      <body>
        <MantineProvider defaultColorScheme="light">
          <AppShell>{children}</AppShell>
          <Toaster position="top-center" />
        </MantineProvider>
      </body>
    </html>
  );
}
