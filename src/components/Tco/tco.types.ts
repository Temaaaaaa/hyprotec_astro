export type CostMetricKey = 'purchase' | 'parts' | 'service';

export interface CostMetric {
  key: CostMetricKey;
  label: string;
}

export interface CostProduct {
  name: string;
  shortName: string;
  values: Record<CostMetricKey, number>;
}

export interface TcoCard {
  title: string;
  image: string;
  href: string;
  external?: boolean;
}

export interface EquipmentMixItem {
  year: string;
  american: number;
  domestic: number;
}

export interface TcoSummaryContent {
  eyebrow: string;
  introBefore: string;
  introBrands: string;
  introAfter: string;
  paragraphs: string[];
  callout: string;
  chartTitle: string;
  chartDescription: string;
  americanLabel: string;
  domesticLabel: string;
  mix: EquipmentMixItem[];
}

export interface TcoContent {
  title: string;
  period: string;
  tableLabel: string;
  tableCaption: string;
  metricHeading: string;
  totalLabel: string;
  currency: string;
  chartTitle: string;
  chartDescription: string;
  legendLabel: string;
  notesLabel: string;
  notes: string[];
  cardsLabel: string;
  moreLabel: string;
  externalLinkLabel: string;
  metrics: CostMetric[];
  products: CostProduct[];
  cards: TcoCard[];
  summary: TcoSummaryContent;
}
