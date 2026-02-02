export type Marketplace = 'Mercado Livre' | 'Shopee' | 'TikTok Shop' | 'Temu' | 'Outro';

export interface Product {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  productUrl: string;
  marketplace: Marketplace;
  imageHint?: string;
  createdAt?: any;
}
