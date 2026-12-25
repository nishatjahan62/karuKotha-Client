
export interface StatusCount {
  status: string;
  count: number;
}

export interface RoleCount {
  role: string;
  count: number;
}

export interface DashboardOrder {
  id: string;
  status: string;
  totalAmount: number | string;
  createdAt: string;
  customer?: {
    name: string;
    email?: string;
  };
  items?: Array<{
    id?: string;
    quantity: number;
    product?: {
      name: string;
    };
  }>;
}

export interface AdminDashboardData {
  users: {
    total: number;
    byRole: RoleCount[];
  };
  products: {
    total: number;
    byStatus: StatusCount[];
  };
  orders: {
    total: number;
    byStatus: StatusCount[];
  };
  revenue: number;
  recentOrders?: DashboardOrder[];
}

export interface SellerDashboardData {
  products: {
    total: number;
    active: number;
    lowStock: number;
    inactive: number;
  };
  sales: number;
  orders: {
    total: number;
    byStatus: StatusCount[];
  };
  recentOrders: DashboardOrder[];
}

export interface CustomerDashboardData {
  orders: {
    total: number;
    byStatus: StatusCount[];
  };
  spending: number;
  recentOrders: DashboardOrder[];
}

export type DashboardData =
  | AdminDashboardData
  | SellerDashboardData
  | CustomerDashboardData;
