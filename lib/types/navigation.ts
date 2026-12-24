import type { ReactNode } from "react";

export type NavItem = {
  label: string;
  href: string;
  group?: string;
  menuColWidth?: number;
  children?: NavItem[];
};

export interface HeaderProps {
  items: NavItem[];
  logo: ReactNode;
  chat: ReactNode;
  exploreHref: string;
}
