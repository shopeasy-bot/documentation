import { NavTitle } from '@/components/nav/title';
import { UserButton } from '@/components/nav/user-button';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

/** Menu da documentação: os mesmos destinos do menu do site. */
export const baseOptions: BaseLayoutProps = {
  themeSwitch: { enabled: false },
  nav: {
    title: <NavTitle />,
    transparentMode: "top",
  },
  links: [
    { text: "Início", url: "/", active: "url" },
    { text: "Documentação", url: "/docs", active: "nested-url" },
    { text: "Planos", url: "/plans", active: "nested-url" },
    { text: "Blog", url: "/blog", active: "nested-url" },
    { text: "Suporte", url: "/support", active: "nested-url" },
    { type: 'custom', children: <UserButton />, secondary: true },
  ],
};
