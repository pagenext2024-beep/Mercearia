
export interface Product {
  id: string;
  name: string;
  category: string;
  unit: string;
  image: string;
  freshness: number; // 0-100
  description: string;
  origin: string;
}

export interface Recipe {
  title: string;
  description: string;
  ingredients: string[];
  instructions: string[];
}

export interface StockData {
  day: string;
  sales: number;
  stock: number;
}
