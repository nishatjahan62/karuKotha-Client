
import { apiFetch } from "@/lib/api";

// Data required to create an order from the customer's cart.
export interface CreateOrderInput {
  items: {
    productId: string;
    quantity: number;
  }[];
}

// Minimum order information needed after order creation.
export interface CreatedOrder {
  id: string;
  status: string;
  totalAmount: string | number;
}

// Stripe Checkout Session response from the backend.
export interface CheckoutSession {
  checkoutUrl: string;
  sessionId: string;
}

// Create a pending order using the selected cart items.
export async function createOrder(
  token: string,
  input: CreateOrderInput,
): Promise<CreatedOrder> {
  return apiFetch<CreatedOrder>("/orders", {
    method: "POST",
    token,
    body: JSON.stringify(input),
  });
}

// Request a Stripe Checkout Session for the created order.
export async function createCheckoutSession(
  token: string,
  orderId: string,
): Promise<CheckoutSession> {
  return apiFetch<CheckoutSession>("/payments/checkout", {
    method: "POST",
    token,
    body: JSON.stringify({ orderId }),
  });
}
