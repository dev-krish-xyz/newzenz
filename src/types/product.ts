export interface ProductImage {
  url: string;
  alt: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  material: string;
  dimensions: string;
  printTime: string;
  price: number;
  images: ProductImage[];
  featured: boolean;
  available: boolean;
  createdAt: string;
}
