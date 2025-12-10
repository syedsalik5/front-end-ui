export interface WholesaleItem {
  platform: string;
  supplier: string;
  moq: number;
  unit_price: number;
  unit_price_pkr: number;
  currency: string;
  lead_time: string;
  origin: string;
  moq_listing: number;
  attributes_listing: Record<string, any>;
}

export interface RetailItem {
  seller: string;
  platform: string;
  list_price: number;
  promo: string;
  url: string;
  title: string;
}

export interface LinksUsed {
  [key: string]: string;
}

export interface ScraperResponse {
  product_name: string;
  links_used: LinksUsed;
  wholesale: {
    made_in_china: WholesaleItem[];
  };
  retail: RetailItem[];
}

export interface ComparisonData {
  bestRetailPrice: number;
  bestWholesalePrice: number;
  estimatedProfit: number;
  recommendedSupplier: WholesaleItem | null;
  recommendedRetailPlatform: RetailItem | null;
}

