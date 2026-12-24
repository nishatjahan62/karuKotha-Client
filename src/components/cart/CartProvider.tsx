
"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useAuth } from "@/components/auth/AuthProvider";
import {
  addCartItem as addCartItemRequest,
  clearCart as clearCartRequest,
  fetchCart,
  removeCartItem as removeCartItemRequest,
  updateCartItem as updateCartItemRequest,
  type Cart,
} from "@/lib/cart-api";
import { readStoredSession } from "@/lib/auth-storage";

interface CartContextValue {
  readonly cart: Cart | null;
  readonly itemsCount: number;
  readonly subtotal: number;
  readonly loading: boolean;
  readonly error: string | null;
  readonly addItem: (productId: string, quantity: number) => Promise<void>;
  readonly updateItem: (itemId: string, quantity: number) => Promise<void>;
  readonly removeItem: (itemId: string) => Promise<void>;
  readonly clearItems: () => Promise<void>;
  readonly refreshCart: () => Promise<void>;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { readonly children: ReactNode }) {
  const { user, status } = useAuth();

  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Step 1: Read the current access token from the stored session.
  // Step 2: Verify that the session belongs to the currently authenticated user.
  // Step 3: Return the token for protected cart API requests.
  const getToken = useCallback(() => {
    const session = readStoredSession();

    if (!session || session.user.id !== user?.id) {
      throw new Error("Your session has expired. Please sign in again.");
    }

    return session.accessToken;
  }, [user?.id]);

 
  // Step 1: Fetch the cart from the backend.
  // Step 2: Update the cart after the request completes.
  // Step 3: Handle loading and error states.
  const refreshCart = useCallback(async () => {
    if (status !== "authenticated" || user?.role !== "CUSTOMER") {
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const nextCart = await fetchCart(getToken());
      setCart(nextCart);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load your cart.",
      );
    } finally {
      setLoading(false);
    }
  }, [getToken, status, user?.role]);

  // Fetch the cart after authentication becomes ready.
  // setTimeout moves the request initiation outside the synchronous effect.
  useEffect(() => {
    if (status !== "authenticated" || user?.role !== "CUSTOMER") {
      return;
    }

    const timeout = window.setTimeout(() => {
      void refreshCart();
    }, 0);

    return () => window.clearTimeout(timeout);
  }, [status, user?.id, user?.role, refreshCart]);


  // Step 1: Get a valid access token.
  // Step 2: Send the product ID and quantity to the backend.
  // Step 3: Replace the local cart with the updated server response.
  const addItem = useCallback(
    async (productId: string, quantity: number) => {
      setError(null);

      try {
        const nextCart = await addCartItemRequest(getToken(), {
          productId,
          quantity,
        });

        setCart(nextCart);
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Unable to add this product.";

        setError(message);
        throw err;
      }
    },
    [getToken],
  );

  // Step 1: Send the cart item ID and new quantity to the backend.
  // Step 2: The backend validates the product stock and updates the item.
  // Step 3: Replace the local cart with the updated response.
  const updateItem = useCallback(
    async (itemId: string, quantity: number) => {
      setError(null);

      try {
        const nextCart = await updateCartItemRequest(
          getToken(),
          itemId,
          quantity,
        );

        setCart(nextCart);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to update quantity.",
        );
        throw err;
      }
    },
    [getToken],
  );

  // Step 1: Ask the backend to remove the selected cart item.
  // Step 2: After success, remove that item from the local cart state.
  // Step 3: Keep the remaining cart items unchanged.
  const removeItem = useCallback(
    async (itemId: string) => {
      setError(null);

      try {
        await removeCartItemRequest(getToken(), itemId);

        setCart((current) =>
          current
            ? {
                ...current,
                items: current.items.filter((item) => item.id !== itemId),
              }
            : current,
        );
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Unable to remove this item.",
        );
        throw err;
      }
    },
    [getToken],
  );

  // Step 1: Send a clear-cart request to the backend.
  // Step 2: Wait for successful deletion of all cart items.
  // Step 3: Keep the cart but replace its items with an empty array.
  const clearItems = useCallback(async () => {
    setError(null);

    try {
      await clearCartRequest(getToken());

      setCart((current) =>
        current ? { ...current, items: [] } : current,
      );
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to clear your cart.",
      );
      throw err;
    }
  }, [getToken]);

  // Only expose cart data belonging to the currently authenticated customer.
  // This prevents another user's previous cart from appearing after logout
  // or when the authenticated account changes.
  const activeCart =
    status === "authenticated" &&
    user?.role === "CUSTOMER" &&
    cart?.userId === user.id
      ? cart
      : null;

  // Calculate the total number of products in the cart.
  // Example: 2 products + 3 products = 5 items.
  const itemsCount = useMemo(
    () =>
      activeCart?.items.reduce(
        (total, item) => total + item.quantity,
        0,
      ) ?? 0,
    [activeCart],
  );

  // Calculate the subtotal using the current product prices and quantities.
  const subtotal = useMemo(
    () =>
      activeCart?.items.reduce(
        (total, item) =>
          total + Number(item.product.price) * item.quantity,
        0,
      ) ?? 0,
    [activeCart],
  );

  // Expose the cart data and available cart operations to child components.
  const value = useMemo<CartContextValue>(
    () => ({
      cart: activeCart,
      itemsCount,
      subtotal,
      loading,
      error,
      addItem,
      updateItem,
      removeItem,
      clearItems,
      refreshCart,
    }),
    [
      activeCart,
      itemsCount,
      subtotal,
      loading,
      error,
      addItem,
      updateItem,
      removeItem,
      clearItems,
      refreshCart,
    ],
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
}

// Access the cart state and operations from any component inside CartProvider.
export function useCart(): CartContextValue {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }

  return context;
}
