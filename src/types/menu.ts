export interface MenuVariant {
  label: string;
  price: number;
}

export type CategoryId =
  | 'all'
  | 'fast-food'
  | 'pizza-pasta-fry'
  | 'set-menu'
  | 'chinese-family'
  | 'biriyani-bangla'
  | 'drinks-desserts';

export interface MenuCategory {
  id: Exclude<CategoryId, 'all'>;
  nameBn: string;
  nameEn: string;
  shortLabel: string;
  itemCountLabel: string;
}

export interface MenuItem {
  id: number;
  name: string;
  nameEn: string;
  categoryId: Exclude<CategoryId, 'all'>;
  subcategory: string;
  subcategoryEn: string;
  image: string;
  price?: number;
  portionLabel?: string;
  variants?: MenuVariant[];
  description?: string;
  descriptionEn?: string;
  searchKeywords: string;
  isSignature?: boolean;
}

export interface CartItem {
  cartId: string;
  itemId: number;
  name: string;
  nameEn: string;
  categoryName: string;
  subcategory: string;
  variantLabel: string;
  price: number;
  quantity: number;
  image: string;
}

export type OrderType = 'home-delivery' | 'takeaway' | 'dine-in';

export type PaymentMethod = 'cod' | 'bkash' | 'nagad' | 'rocket';

export interface OrderRecord {
  orderNumber: string;
  customerName: string;
  phone: string;
  orderType: OrderType;
  address: string;
  paymentMethod: PaymentMethod;
  transactionId?: string;
  items: CartItem[];
  subtotal: number;
  deliveryCharge: number;
  grandTotal: number;
  createdAt: string;
}

export interface GalleryItem {
  id: string;
  titleEn: string;
  titleBn: string;
  descriptionEn: string;
  categoryTag: string;
  image: string;
  featuredPrice: string;
  linkedCategory: Exclude<CategoryId, 'all'>;
}

export interface CustomerReview {
  id: string;
  customerName: string;
  orderedItem: string;
  visitType: 'ডাইন-ইন' | 'হোম ডেলিভারি' | 'টেকওয়ে';
  rating: number;
  comment: string;
  dateLabel: string;
  dishImage?: string;
}
