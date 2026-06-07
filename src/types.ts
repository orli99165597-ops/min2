export interface MenuItem {
  id: string;
  name: string;
  price: string;
  description: string;
  image: string;
  badge?: string;
  badgeType?: 'primary' | 'secondary';
}

export interface NavLink {
  label: string;
  href: string;
}
