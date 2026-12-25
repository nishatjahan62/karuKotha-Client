
import type { UserRole } from '@/types/auth';

// Step 1: Define product and order statuses
export type ProductStatus = 'ACTIVE' | 'INACTIVE';

export type OrderStatus =
  | 'PENDING'
  | 'PAID'
  | 'SHIPPED'
  | 'DELIVERED'
  | 'CANCELLED';

// Step 2: Define dashboard status statistics
export interface StatusCount<T extends string> {
  status: T;
  count: number;
}

// Step 3: Define admin dashboard response
export interface AdminDashboardData {
  users: {
    total: number;
    byRole: StatusCount<UserRole>[];
  };

  products: {
    total: number;
    byStatus: StatusCount<ProductStatus>[];
  };

  orders: {
    total: number;
    byStatus: StatusCount<OrderStatus>[];
  };

  revenue: string;
}

// Step 4: Define product information
export interface DashboardProduct {
  id: string;
  name: string;
  imageUrl: string | null;
}

// Step 5: Define dashboard order item
export interface DashboardOrderItem {
  quantity: number;
  unitPrice: string | number;
  product: DashboardProduct;
}

// Step 6: Define recent order
export interface DashboardOrder {
  id: string;
  status: OrderStatus;
  totalAmount: string | number;
  createdAt: string;
  items: DashboardOrderItem[];
  payment: {
    status: string;
    paidAt?: string | null;
  } | null;
  customer?: {
    name: string;
    email: string;
  };
}

// Step 7: Define seller dashboard response
export interface SellerDashboardData {
  products: {
    total: number;
    active: number;
    inactive: number;
    lowStock: number;
  };

  orders: {
    total: number;
    byStatus: StatusCount<OrderStatus>[];
  };

  sales: string;
  recentOrders: DashboardOrder[];
}

// Step 8: Define customer dashboard response
export interface CustomerDashboardData {
  orders: {
    total: number;
    byStatus: StatusCount<OrderStatus>[];
  };

  spending: string;
  recentOrders: DashboardOrder[];
}

// Step 9: Define all dashboard response types
export type DashboardData =
  | AdminDashboardData
  | SellerDashboardData
  | CustomerDashboardData;
