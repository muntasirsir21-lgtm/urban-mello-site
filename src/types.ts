export interface Product {
  id: string;
  title: string;
  description: string;
  imageUrl?: string;
  images?: string[];
  videoUrl?: string;
  affiliateUrl: string;
  price: number;
  rating: number;
  pros: string[];
  cons: string[];
  isBestOverall: boolean;
  category: string;
  createdAt: string;
}
