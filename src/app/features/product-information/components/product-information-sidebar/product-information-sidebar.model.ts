export interface ProductInformationTocItem {
  id: string;
  label: string;
}

export interface ProductInformationSidebarContent {
  tocTitle: string;
  demo: { title: string; description: string; button: { label: string; href: string } };
}
