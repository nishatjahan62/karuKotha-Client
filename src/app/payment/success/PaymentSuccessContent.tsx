"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Clock, XCircle } from "lucide-react";

import { useAuth } from "@/components/auth/AuthProvider";
import { useCart } from "@/components/cart/CartProvider";
import { readStoredSession } from "@/lib/auth-storage";
import { getPaymentStatus } from "@/lib/payment-api";

type VerificationStatus = "checking" | "success" | "failed" | "error";

export default function PaymentSuccessContent() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get("orderId");

  const { status: authStatus } = useAuth();
  const { clearItems } = useCart();

  const [verificationStatus, setVerificationStatus] =
    useState<VerificationStatus>("checking");
  const [message, setMessage] = useState(
    "Waiting for payment confirmation...",
  );

  useEffect(() => {
    if (authStatus !== "authenticated" || !orderId) return;

    let cancelled = false;

    const verifyPayment = async () => {
      const session = readStoredSession();

      if (!session?.accessToken) {
        if (cancelled) return;

        setVerificationStatus("error");
        setMessage("Your session has expired. Please log in again.");
        return;
      }

      for (let attempt = 0; attempt < 30; attempt++) {
        if (cancelled) return;

        try {
          const result = await getPaymentStatus(
            session.accessToken,
            orderId,
          );

          if (cancelled) return;

          const payment = result.payment;

          if (
            payment.status === "COMPLETED" &&
            payment.order.status === "PAID"
          ) {
            try {
              await clearItems();

              if (cancelled) return;

              setVerificationStatus("success");
              setMessage(
                "Your payment was successful and your order is confirmed.",
              );
            } catch {
              if (cancelled) return;

              setVerificationStatus("success");
              setMessage(
                "Your payment was successful, but the cart could not be cleared. You can clear it from your cart.",
              );
            }

            return;
          }

          if (payment.status === "FAILED") {
            setVerificationStatus("failed");
            setMessage("Payment could not be completed.");
            return;
          }
        } catch {
          // Retry while the payment webhook is processing.
        }

        await new Promise((resolve) => setTimeout(resolve, 2000));
      }

      if (!cancelled) {
        setMessage(
          "Payment confirmation is taking longer than expected. Please check your order status again later.",
        );
      }
    };

    void verifyPayment();

    return () => {
      cancelled = true;
    };
  }, [authStatus, orderId, clearItems]);

  const isUnauthenticated = authStatus === "unauthenticated";
  const isMissingOrderId = !orderId;

  const displayStatus: VerificationStatus =
    isUnauthenticated || isMissingOrderId
      ? "error"
      : verificationStatus;

  const displayMessage = isUnauthenticated
    ? "Please log in to verify your payment."
    : isMissingOrderId
      ? "Order information is missing."
      : message;

  return (
    <main className="mx-auto flex min-h-[70vh] max-w-2xl items-center justify-center px-4 py-16">
      <div className="w-full rounded-3xl border border-border bg-card p-8 text-center shadow-sm sm:p-12">
        {displayStatus === "success" ? (
          <CheckCircle2 className="mx-auto h-16 w-16 text-green-600" />
        ) : displayStatus === "failed" || displayStatus === "error" ? (
          <XCircle className="mx-auto h-16 w-16 text-destructive" />
        ) : (
          <Clock className="mx-auto h-16 w-16 text-primary" />
        )}

        <h1 className="mt-6 text-2xl font-bold text-foreground">
          {displayStatus === "success"
            ? "Payment Successful!"
            : displayStatus === "failed"
              ? "Payment Failed"
              : displayStatus === "error"
                ? "Unable to Verify Payment"
                : "Verifying Payment..."}
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-muted-foreground">
          {displayMessage}
        </p>

        {orderId && (
          <p className="mt-4 text-xs text-muted-foreground">
            Order ID: {orderId}
          </p>
        )}

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          {displayStatus === "success" ? (
            <Link
              href="/customer/orders"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-colors hover:bg-terracotta-dark"
            >
              View My Orders
            </Link>
          ) : (
            <Link
              href="/cart"
              className="inline-flex h-12 items-center justify-center rounded-full bg-primary px-7 text-sm font-semibold text-primary-foreground transition-colors hover:bg-terracotta-dark"
            >
              Back to Cart
            </Link>
          )}

          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-full border border-border px-7 text-sm font-semibold text-foreground transition-colors hover:bg-muted"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </main>
  );
}