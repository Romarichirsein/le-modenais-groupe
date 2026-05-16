import { ReactNode } from 'react';

export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface ServiceBranch {
  id: string;
  name: string;
  title: string;
  description: string;
  image: string;
  href: string;
  details: (string | { label: string; icon?: ReactNode })[];
}
