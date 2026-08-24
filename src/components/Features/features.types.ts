export type FeatureIconName = 'team' | 'technology' | 'research';

export interface FeatureItem {
  icon: FeatureIconName;
  title: string;
  text: string;
}

export interface FeaturesContent {
  title: string;
  items: readonly FeatureItem[];
}
