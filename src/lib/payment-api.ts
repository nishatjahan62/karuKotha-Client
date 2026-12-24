import { apiFetch } from "@/lib/api";

export interface PaymentStatus {
  id: string;
  status: string;
  amount: string | number;
  order: {
    id: string;
    status: string;
    totalAmount: string | number;
    customerId: string;
  };
}

export async function getPaymentStatus(
  token: string,
  orderId: string,
): Promise<{ payment: PaymentStatus }> {
  return apiFetch<{ payment: PaymentStatus }>(
    `/payments/orders/${encodeURIComponent(orderId)}`,
    { token },
  );
}