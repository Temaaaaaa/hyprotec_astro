export interface ServiceItem {
  title: string;
  image: string;
  href: string;
}

export interface ServicesContent {
  title: string;
  linkLabel: string;
  listLabel: string;
  items: ServiceItem[];
}
