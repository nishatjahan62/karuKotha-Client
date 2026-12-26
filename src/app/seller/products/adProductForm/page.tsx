"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ImagePlus,
  Loader2,
  PackagePlus,
  X,
} from "lucide-react";

import { apiFetch, ApiError } from "@/lib/api";
import { readStoredSession } from "@/lib/auth-storage";
import { ProtectedRoute } from "@/components/auth/ProtectedRoute";

interface Category {
  id: string;
  name: string;
}

type ProductStatus = "ACTIVE" | "INACTIVE";

interface ProductFormData {
  name: string;
  description: string;
  price: string;
  stock: string;
  categoryId: string;
  status: ProductStatus;
}

// STEP 1: Extract categories from supported API response structures.
function extractCategories(value: unknown): Category[] {
  if (Array.isArray(value)) {
    return value.filter(
      (item): item is Category =>
        typeof item === "object" &&
        item !== null &&
        "id" in item &&
        "name" in item &&
        typeof item.id === "string" &&
        typeof item.name === "string",
    );
  }

  if (typeof value !== "object" || value === null) {
    return [];
  }

  const response = value as Record<string, unknown>;

  for (const key of ["categories", "items", "results", "data"]) {
    if (key in response) {
      const categories = extractCategories(response[key]);

      if (categories.length > 0) {
        return categories;
      }
    }
  }

  return [];
}

// STEP 2: Convert API errors into readable messages.
function getErrorMessage(error: unknown): string {
  if (error instanceof ApiError) {
    return error.message;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

function AddProductForm() {
  const router = useRouter();

  // STEP 3: Manage form fields and UI states.
  const [formData, setFormData] = useState<ProductFormData>({
    name: "",
    description: "",
    price: "",
    stock: "0",
    categoryId: "",
    status: "ACTIVE",
  });

  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [loadingCategories, setLoadingCategories] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // STEP 4: Fetch categories when the form page loads.
  useEffect(() => {
    let isMounted = true;

    async function loadCategories() {
      setLoadingCategories(true);
      setError("");

      try {
        const result = await apiFetch<unknown>("/categories");
        const categoryList = extractCategories(result);

        if (isMounted) {
          setCategories(categoryList);
        }
      } catch (err) {
        if (isMounted) {
          setError(getErrorMessage(err));
        }
      } finally {
        if (isMounted) {
          setLoadingCategories(false);
        }
      }
    }

    void loadCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  // STEP 5: Revoke the previous preview URL when it changes or the page unmounts.
  useEffect(() => {
    return () => {
      if (imagePreview) {
        URL.revokeObjectURL(imagePreview);
      }
    };
  }, [imagePreview]);

  // STEP 6: Update a form field without changing other fields.
  function handleChange(field: keyof ProductFormData, value: string) {
    setFormData((current) => ({
      ...current,
      [field]: value,
    }));
  }

  // STEP 7: Validate and update the selected image and preview.
  function handleImageChange(file: File | null) {
    setError("");

    if (!file) {
      setSelectedImage(null);
      setImagePreview("");
      return;
    }

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    // Create the preview URL inside the user interaction handler.
    const previewUrl = URL.createObjectURL(file);

    setSelectedImage(file);
    setImagePreview(previewUrl);
  }

  // STEP 8: Submit the product using multipart/form-data.
  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!formData.categoryId) {
      setError("Please select a product category.");
      return;
    }

    const price = Number(formData.price);
    const stock = Number(formData.stock);

    if (!Number.isFinite(price) || price <= 0) {
      setError("Please enter a valid product price.");
      return;
    }

    if (!Number.isInteger(stock) || stock < 0) {
      setError("Stock must be a whole number and cannot be negative.");
      return;
    }

    const session = readStoredSession();

    if (!session?.accessToken) {
      setError("Your session has expired. Please log in again.");
      return;
    }

    // STEP 9: Prepare the product fields for multipart upload.
    const payload = new FormData();

    payload.append("name", formData.name.trim());
    payload.append("description", formData.description.trim());
    payload.append("price", String(price));
    payload.append("stock", String(stock));
    payload.append("categoryId", formData.categoryId);
    payload.append("status", formData.status);

    if (selectedImage) {
      payload.append("image", selectedImage);
    }

    setSubmitting(true);

    try {
      // STEP 10: Create the product through the authenticated endpoint.
      await apiFetch("/products", {
        method: "POST",
        token: session.accessToken,
        body: payload,
      });

      setSuccess("Product added successfully.");

      // STEP 11: Return to My Products after successful creation.
      router.push("/seller/products");
      router.refresh();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      {/* STEP 12: Page heading and navigation. */}
      <div>
        <Link
          href="/seller/products"
          className="mb-4 inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to My Products
        </Link>

        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-primary/10 p-3 text-primary">
            <PackagePlus className="h-6 w-6" />
          </div>

          <div>
            <h1 className="text-2xl font-bold tracking-tight">
              Add New Product
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Add a new handmade product to your shop.
            </p>
          </div>
        </div>
      </div>

      {/* STEP 13: Display errors and success messages. */}
      {error && (
        <div
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 text-sm text-destructive"
        >
          {error}
        </div>
      )}

      {success && (
        <div
          role="status"
          className="rounded-lg border border-green-500/30 bg-green-500/5 p-4 text-sm text-green-700 dark:text-green-400"
        >
          {success}
        </div>
      )}

      {/* STEP 14: Render the product creation form. */}
      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border bg-card p-5 sm:p-7"
      >
        {/* Product name */}
        <div className="space-y-2">
          <label htmlFor="name" className="text-sm font-medium">
            Product Name *
          </label>

          <input
            id="name"
            type="text"
            required
            minLength={3}
            maxLength={150}
            value={formData.name}
            onChange={(event) => handleChange("name", event.target.value)}
            placeholder="Enter product name"
            className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Product description */}
        <div className="space-y-2">
          <label htmlFor="description" className="text-sm font-medium">
            Description *
          </label>

          <textarea
            id="description"
            required
            minLength={10}
            maxLength={5000}
            rows={5}
            value={formData.description}
            onChange={(event) =>
              handleChange("description", event.target.value)
            }
            placeholder="Describe your product..."
            className="w-full resize-y rounded-lg border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Price and stock */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="price" className="text-sm font-medium">
              Price (৳) *
            </label>

            <input
              id="price"
              type="number"
              required
              min="0.01"
              step="0.01"
              value={formData.price}
              onChange={(event) => handleChange("price", event.target.value)}
              placeholder="Enter price"
              className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
            />
          </div>

          <div className="space-y-2">
            <label htmlFor="stock" className="text-sm font-medium">
              Available Stock *
            </label>

            <input
              id="stock"
              type="number"
              required
              min="0"
              step="1"
              value={formData.stock}
              onChange={(event) => handleChange("stock", event.target.value)}
              placeholder="Enter stock quantity"
              className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
        </div>

        {/* Category selection */}
        <div className="space-y-2">
          <label htmlFor="categoryId" className="text-sm font-medium">
            Category *
          </label>

          <select
            id="categoryId"
            required
            value={formData.categoryId}
            onChange={(event) =>
              handleChange("categoryId", event.target.value)
            }
            disabled={loadingCategories || categories.length === 0}
            className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary disabled:cursor-not-allowed disabled:opacity-60"
          >
            <option value="">
              {loadingCategories
                ? "Loading categories..."
                : categories.length === 0
                  ? "No categories available"
                  : "Select a category"}
            </option>

            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>

          {!loadingCategories && categories.length === 0 && (
            <p className="text-xs text-muted-foreground">
              No categories were returned by the category API.
            </p>
          )}
        </div>

        {/* Product image */}
        <div className="space-y-2">
          <label htmlFor="image" className="text-sm font-medium">
            Product Image
          </label>

          <div className="rounded-lg border border-dashed p-4">
            {imagePreview ? (
              <div className="relative w-fit">
                <img
                  src={imagePreview}
                  alt="Product preview"
                  className="h-48 w-48 rounded-lg border object-cover"
                />

                <button
                  type="button"
                  onClick={() => handleImageChange(null)}
                  aria-label="Remove selected image"
                  className="absolute -right-2 -top-2 rounded-full bg-destructive p-1.5 text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ) : (
              <label
                htmlFor="image"
                className="flex cursor-pointer flex-col items-center justify-center gap-2 py-8 text-center text-muted-foreground transition hover:text-foreground"
              >
                <ImagePlus className="h-9 w-9" />
                <span className="text-sm font-medium">
                  Click to upload product image
                </span>
                <span className="text-xs">Image files only</span>
              </label>
            )}

            <input
              id="image"
              type="file"
              accept="image/*"
              onChange={(event) =>
                handleImageChange(event.target.files?.[0] ?? null)
              }
              className={imagePreview ? "mt-4 block text-sm" : "sr-only"}
            />
          </div>
        </div>

        {/* Product status */}
        <div className="space-y-2">
          <label htmlFor="status" className="text-sm font-medium">
            Product Status
          </label>

          <select
            id="status"
            value={formData.status}
            onChange={(event) => handleChange("status", event.target.value)}
            className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none focus:ring-2 focus:ring-primary"
          >
            <option value="ACTIVE">Active</option>
            <option value="INACTIVE">Inactive</option>
          </select>

          <p className="text-xs text-muted-foreground">
            Active products can appear in the public product listing.
          </p>
        </div>

        {/* STEP 15: Submit or cancel product creation. */}
        <div className="flex flex-col-reverse gap-3 border-t pt-5 sm:flex-row sm:justify-end">
          <Link
            href="/seller/products"
            className="inline-flex items-center justify-center rounded-lg border px-5 py-3 text-sm font-medium transition hover:bg-muted"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={
              submitting ||
              loadingCategories ||
              categories.length === 0
            }
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {submitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Adding Product...
              </>
            ) : (
              <>
                <PackagePlus className="h-4 w-4" />
                Add Product
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

// STEP 16: Protect this page so only sellers can access it.
export default function AddProductPage() {
  return (
    <ProtectedRoute allowedRoles={["SELLER"]}>
      <AddProductForm />
    </ProtectedRoute>
  );
}