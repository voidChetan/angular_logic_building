export interface NavSubItem {
  label: string;
  route: string;
  icon: string;
  badge?: string;
  description: string;
}

export interface NavItem {
  label: string;
  icon: string;
  route?: string;
  children?: NavSubItem[];
  color: string;
}