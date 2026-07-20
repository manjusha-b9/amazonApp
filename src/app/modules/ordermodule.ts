export interface ordermodule {
  orderId?: number;
  userId: number;
  productId: number;
  productName: string;
  quantity: number;
  totalPrice: number;
  status?: string;
  orderDate?: Date;
}