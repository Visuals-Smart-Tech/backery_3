export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'cakes' | 'pastries' | 'cookies' | 'bread' | 'drinks' | 'signature';
  isFeatured?: boolean;
  isSeasonal?: boolean;
  isBestSeller?: boolean;
  rating?: number;
  dietary?: ('vegan' | 'gluten-free' | 'dairy-free')[];
}
