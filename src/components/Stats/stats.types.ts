export type StatArea = 'wells' | 'tests' | 'drilling' | 'cement' | 'samples' | 'drilling-deviations' | 'cement-deviations';

export interface StatItem {
  area: StatArea;
  value: number;
  label: string;
  percentage?: number;
}

export interface StatsContent {
  title: string;
  listLabel: string;
  items: readonly StatItem[];
}
