
import { apiFetch } from "@/lib/api";

export interface CartProduct {
  readonly id: string;
  readonly name: string;
  readonly slug: string;
  readonly price: string | number;
  readonly stock: number;
  readonly imageUrl: string | null;
  readonly status: string;
  readonly sellerId: string;
}

export interface CartItem {
  readonly id: string;
  readonly cartId: string;
  readonly productId: string;
  readonly quantity: number;
  readonly product: CartProduct;
}

export interface Cart {
  readonly id: string;
  readonly userId: string;
  readonly items: CartItem[];
  readonly createdAt: string;
  readonly updatedAt: string;
}

export async function fetchCart(token: string): Promise<Cart> {
  return apiFetch<Cart>("/cart", { token });
}

export async function addCartItem(
  token: string,
  input: { productId: string; quantity: number },
): Promise<Cart> {
  return apiFetch<Cart>("/cart/items", {
    method: "POST",
    token,
    body: JSON.stringify(input),
  });
}

export async function updateCartItem(
  token: string,
  itemId: string,
  quantity: number,
): Promise<Cart> {
  return apiFetch<Cart>(`/cart/items/${itemId}`, {
    method: "PATCH",
    token,
    body: JSON.stringify({ quantity }),
  });
}

export async function removeCartItem(
  token: string,
  itemId: string,
): Promise<{ id: string }> {
  return apiFetch<{ id: string }>(`/cart/items/${itemId}`, {
    method: "DELETE",
    token,
  });
}

export async function clearCart(
  token: string,
): Promise<{ cleared: boolean }> {
  return apiFetch<{ cleared: boolean }>("/cart", {
    method: "DELETE",
    token,
  });
}
