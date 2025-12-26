import { LucideIcon } from 'lucide-react';

// Level 3: The actual clickable app/page
export interface AppItem {
  id: string;
  label: string;
  subLabel?: string;
  icon: LucideIcon;
}

// Level 2: The functional section (one of the 25)
export interface AppSection {
  title: string;
  items: AppItem[];
}

// Level 1: The major functional group (one of the 6)
export interface AppGroup {
  title: string;
  sections: AppSection[];
}
