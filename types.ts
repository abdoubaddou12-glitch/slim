
export type Category = 'electronics' | 'home' | 'cars';

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  description: string;
  category: Category;
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  customerName: string;
  city: string;
  phone: string;
  items: CartItem[];
  total: number;
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  date: string;
}

export interface SiteSettings {
  fbPixel: string;
  googlePixel: string;
  tiktokPixel: string;
  googleSheetsUrl: string;
  domain: string;
  nameServer: string;
  customScripts: string;
}
