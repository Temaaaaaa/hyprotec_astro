export interface TrustClient {
  name: string;
  image: string;
}

export interface TrustContent {
  title: string;
  subtitle: string;
  marqueeLabel: string;
  clients: TrustClient[];
}
