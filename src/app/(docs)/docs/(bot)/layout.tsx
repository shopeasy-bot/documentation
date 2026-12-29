import { DocsLayout, DocsLayoutProps } from 'fumadocs-ui/layouts/notebook';
import type { ReactNode } from 'react';
import type { Metadata } from 'next';
import { baseOptions } from '@/app/layout.config';
import { botSource } from '@/lib/sourcer';
import { BannerDiscordNav } from '@/components/nav/bannerDiscord';
import { SidebarBanner } from '@/components/sidebar/banner';
import { DocsModeToggle } from '@/components/docs-mode-toggle';

const docsOptions: DocsLayoutProps = {
  ...baseOptions,
  tree: botSource.pageTree,
  links: baseOptions.links,
  sidebar: {
    prefetch: false,
    footer: [<BannerDiscordNav key="discord" />],
    lang: "pt-br",
    banner: [
      <SidebarBanner key="banner" />,
      <DocsModeToggle key="mode-toggle" />,
    ],
  },
  themeSwitch: { enabled: false },
  nav: {
    ...baseOptions.nav,
    mode: "top",
  },
};

export const metadata: Metadata = {
  title: { template: '%s | ShopEasy Docs', default: 'ShopEasy Docs' },
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <DocsLayout {...docsOptions}>
      {children}
    </DocsLayout>
  );
}
