export interface AboutTextItem {
  type: 'text';
  title?: string;
  text: string;
}

export interface AboutPatentItem {
  type: 'patent';
  alt: string;
  caption: string;
}

export type AboutItem = AboutTextItem | AboutPatentItem;

export interface AboutContent {
  title: string;
  items: readonly AboutItem[];
}
