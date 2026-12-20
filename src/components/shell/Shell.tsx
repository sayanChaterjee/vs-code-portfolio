'use client';

import { MotionConfig } from 'motion/react';
import type { ReactNode } from 'react';

import { ActivityBar } from './ActivityBar';
import { CommandPalette } from './CommandPalette';
import { EditorPane } from './EditorPane';
import { Explorer } from './Explorer';
import { MobileNav } from './MobileNav';
import { ShellProvider } from './ShellProvider';
import { StatusBar } from './StatusBar';
import { Breadcrumbs, Tabs } from './Tabs';
import { Titlebar } from './Titlebar';
import { Toast } from './Toast';

export function Shell({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <ShellProvider>
        <a
          href="#editor"
          className="fixed top-2 left-2 z-[60] -translate-y-16 rounded bg-primary px-3 py-1.5 text-sm text-primary-fg focus:translate-y-0"
        >
          Skip to content
        </a>
        <div className="flex h-dvh flex-col overflow-hidden">
          <Titlebar />
          <div className="flex min-h-0 flex-1">
            <ActivityBar />
            <Explorer />
            <div className="flex min-w-0 flex-1 flex-col bg-editor">
              <Tabs />
              <Breadcrumbs />
              <EditorPane>
                <main>{children}</main>
              </EditorPane>
            </div>
          </div>
          <StatusBar />
          <MobileNav />
        </div>
        <CommandPalette />
        <Toast />
      </ShellProvider>
    </MotionConfig>
  );
}
