export interface AiInformationTocItem {
  id: string;
  label: string;
}

export interface AiInformationSidebarContent {
  tocTitle: string;
  demo: { title: string; description: string; button: { label: string; href: string } };
}
