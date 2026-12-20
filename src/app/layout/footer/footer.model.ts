export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  // Each inner list is a sub-column from md up; they stack into one list on mobile.
  lists: FooterLink[][];
}

export interface FooterSocial {
  id: string;
  icon: string;
  label: string;
  href: string;
  external?: boolean;
}

export interface FooterLocation {
  id: string;
  flag: string;
  address: string;
  // Google Maps link for the office.
  href: string;
}

export interface FooterContent {
  columns: {
    features: FooterColumn;
    industries: FooterColumn;
    company: FooterColumn;
    resources: FooterColumn;
  };
  social: FooterSocial[];
  locations: FooterLocation[];
  tagline: string;
  copyright: (year: number) => string;
}
