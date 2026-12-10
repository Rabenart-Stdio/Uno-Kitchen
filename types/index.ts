export type CategoryType = "Snack" | "Side Dish" | "Hampers" | "Cake";

export interface MenuItem {
  id: string;
  name: string;
  category: CategoryType;
  description: string;
  price: number;
  image: string;
  badge?: string;
  minOrder?: number;
  portionNote?: string;
}

export interface CartItem {
  item: MenuItem;
  quantity: number;
  notes?: string;
}

export type DeliveryMethod = "delivery" | "pickup";

export interface CheckoutFormData {
  fullName: string;
  whatsappNumber: string;
  email: string;
  deliveryMethod: DeliveryMethod;
  address: string;
  cityPostalCode: string;
  preferredDate: string;
  preferredTime: string;
  additionalNotes: string;
  voucherCode: string;
}

export interface OrderSummary {
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  voucherApplied: string;
  grandTotal: number;
  customerData: CheckoutFormData;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  date: string;
  comment: string;
  avatar?: string;
  verified: boolean;
  orderedItem?: string;
}
