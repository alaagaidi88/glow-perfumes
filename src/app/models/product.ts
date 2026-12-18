export interface Product {
  id: string;
  name: string;
  brand: string;
  description: string;
  notes: string;
  price: number;
  imageUrl: string;
  stock: number;
  isNew: boolean;
}

export type NewProduct = Omit<Product, "id">;

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CustomerInfo {
  fullName: string;
  email: string;
  phone: string;
  address: string;
}

export interface Order {
  id: string;
  customer: CustomerInfo;
  client: {
    uid: string;
    email: string | null;
  };
  total: number;
  status: string;
  createdAt: string;
  items: Array<{
    productId: string;
    name: string;
    brand: string;
    price: number;
    quantity: number;
  }>;
}
