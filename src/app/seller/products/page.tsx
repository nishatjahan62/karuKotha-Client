import Link from "next/link";

import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import ProductManagement from "@/components/dashboard/ProductManagement";

export default function SellerProductsPage() {
  return (
    <ProtectedRoute allowedRoles={["SELLER"]}>
      <div className="space-y-6">
        {/* STEP 1: Show the Add Product action above the product list. */}
        <div className="flex justify-end">
          <Link
            href="/seller/products/adProductForm"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
          >
            <span aria-hidden="true">+</span>
            Add Product
          </Link>
        </div>

        {/* STEP 2: Render the existing seller product management section. */}
        <ProductManagement role="SELLER" />
      </div>
    </ProtectedRoute>
  );
}