export interface MenuItem {
  id: string;
  name: string;
  description?: string;
  price?: string;
  category: 'african' | 'german' | 'salad' | 'snack' | 'starter';
  tags?: string[];
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
}
