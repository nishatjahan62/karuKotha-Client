"use client";

import {
  AlertCircle,
  ChevronLeft,
  ChevronRight,
  Eye,
  Loader2,
  RefreshCw,
  Search,
  ShieldCheck,
  UserRound,
  Users,
} from "lucide-react";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";

import { ProtectedRoute } from "@/components/auth/ProtectedRoute";
import { useAuth } from "@/components/auth/AuthProvider";
import { apiFetch } from "@/lib/api";
import { readStoredSession } from "@/lib/auth-storage";

// User information returned by the admin API.
interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "ADMIN" | "CUSTOMER" | "SELLER";
  createdAt: string;
  updatedAt?: string;
  _count?: {
    products: number;
    orders: number;
  };
}

// User details returned by the single-user endpoint.
interface AdminUserDetails extends AdminUser {
  products?: unknown[];
  orders?: unknown[];
}

// Pagination information returned by the API.
interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

interface UserListResponse {
  users: AdminUser[];
  pagination: Pagination;
}

// Safely convert an unknown value into an object.
function getObject(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object") {
    return {};
  }

  return value as Record<string, unknown>;
}

// Normalize common paginated API response structures.
function normalizeUserResponse(value: unknown): UserListResponse {
  const root = getObject(value);

  const usersValue = Array.isArray(root.users)
    ? root.users
    : Array.isArray(root.data)
      ? root.data
      : [];

  const paginationValue = getObject(
    root.pagination ?? root.meta ?? root,
  );

  const users = usersValue as AdminUser[];

  const page = Number(paginationValue.page ?? 1);
  const limit = Number(paginationValue.limit ?? 10);

  const total = Number(
    paginationValue.total ??
      paginationValue.totalItems ??
      users.length,
  );

  const totalPages = Number(
    paginationValue.totalPages ??
      paginationValue.pages ??
      Math.max(1, Math.ceil(total / Math.max(1, limit))),
  );

  return {
    users,
    pagination: {
      page: Number.isFinite(page) ? page : 1,
      limit: Number.isFinite(limit) ? limit : 10,
      total: Number.isFinite(total) ? total : users.length,
      totalPages: Number.isFinite(totalPages)
        ? Math.max(1, totalPages)
        : 1,
    },
  };
}

// Format dates for the user list.
function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Not available";
  }

  return date.toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Display user roles with different colors.
function RoleBadge({
  role,
}: {
  role: AdminUser["role"];
}) {
  const styles: Record<AdminUser["role"], string> = {
    ADMIN: "bg-purple-100 text-purple-700",
    SELLER: "bg-blue-100 text-blue-700",
    CUSTOMER: "bg-emerald-100 text-emerald-700",
  };

  return (
    <span
      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${styles[role]}`}
    >
      {role}
    </span>
  );
}

// Admin users management page content.
function AdminUsersContent() {
  const { user: currentUser } = useAuth();

  const [users, setUsers] = useState<AdminUser[]>([]);

  const [pagination, setPagination] = useState<Pagination>({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });

  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("");
  const [page, setPage] = useState(1);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const [selectedUser, setSelectedUser] =
    useState<AdminUserDetails | null>(null);

  const [detailsLoading, setDetailsLoading] = useState(false);
  const [detailsError, setDetailsError] = useState<string | null>(null);

  // Keep track of the latest user-list request.
  const requestIdRef = useRef(0);

  // Keep track of the latest user-details request.
  const detailsRequestIdRef = useRef(0);

  // Load users from the backend.
  const loadUsers = useCallback(async () => {
    const requestId = ++requestIdRef.current;

    const session = readStoredSession();

    if (!session) {
      setError("Your session has expired. Please sign in again.");
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    const params = new URLSearchParams({
      page: String(page),
      limit: "10",
    });

    if (search.trim()) {
      params.set("search", search.trim());
    }

    if (roleFilter) {
      params.set("role", roleFilter);
    }

    try {
      const result = await apiFetch<unknown>(
        `/admin/users?${params.toString()}`,
        {
          token: session.accessToken,
        },
      );

      // Ignore outdated API responses.
      if (requestId !== requestIdRef.current) {
        return;
      }

      const normalized = normalizeUserResponse(result);

      setUsers(normalized.users);
      setPagination(normalized.pagination);
    } catch (err) {
      if (requestId !== requestIdRef.current) {
        return;
      }

      setError(
        err instanceof Error
          ? err.message
          : "Unable to load users.",
      );
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, [page, roleFilter, search]);

  // Reload users when search, filter or pagination changes.
  useEffect(() => {
    let active = true;

    // Schedule the request outside the synchronous effect execution.
    const timer = window.setTimeout(() => {
      if (active) {
        void loadUsers();
      }
    }, 0);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [loadUsers]);

  // Load individual user details.
  async function openUserDetails(userId: string) {
    const requestId = ++detailsRequestIdRef.current;

    const session = readStoredSession();

    if (!session) {
      setDetailsError("Your session has expired. Please sign in again.");
      return;
    }

    setSelectedUser(null);
    setDetailsError(null);
    setDetailsLoading(true);

    try {
      const result = await apiFetch<unknown>(
        `/admin/users/${userId}`,
        {
          token: session.accessToken,
        },
      );

      // Ignore outdated detail responses.
      if (requestId !== detailsRequestIdRef.current) {
        return;
      }

      const root = getObject(result);
      const detail = getObject(root.user ?? root);

      setSelectedUser(detail as unknown as AdminUserDetails);
    } catch (err) {
      if (requestId !== detailsRequestIdRef.current) {
        return;
      }

      setDetailsError(
        err instanceof Error
          ? err.message
          : "Unable to load user details.",
      );
    } finally {
      if (requestId === detailsRequestIdRef.current) {
        setDetailsLoading(false);
      }
    }
  }

  // Update a customer or seller role.
  async function updateUserRole(
    targetUser: AdminUser,
    newRole: "CUSTOMER" | "SELLER",
  ) {
    if (targetUser.role === newRole) {
      return;
    }

    const confirmed = window.confirm(
      `Change ${targetUser.name}'s role to ${newRole}?`,
    );

    if (!confirmed) {
      return;
    }

    const session = readStoredSession();

    if (!session) {
      setError("Your session has expired. Please sign in again.");
      return;
    }

    setUpdatingId(targetUser.id);
    setError(null);

    try {
      await apiFetch<unknown>(
        `/admin/users/${targetUser.id}/role`,
        {
          method: "PATCH",
          token: session.accessToken,
          body: JSON.stringify({
            role: newRole,
          }),
        },
      );

      // Reload the user list after a successful update.
      await loadUsers();

      // Refresh details if the updated user is currently selected.
      if (selectedUser?.id === targetUser.id) {
        await openUserDetails(targetUser.id);
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to update user role.",
      );
    } finally {
      setUpdatingId(null);
    }
  }

  // Update search and reset pagination.
  function changeSearch(value: string) {
    setSearch(value);
    setPage(1);
  }

  // Update role filter and reset pagination.
  function changeRoleFilter(value: string) {
    setRoleFilter(value);
    setPage(1);
  }

  // Close user details and invalidate pending detail requests.
  function closeUserDetails() {
    detailsRequestIdRef.current += 1;
    setSelectedUser(null);
    setDetailsError(null);
    setDetailsLoading(false);
  }

  const canGoPrevious = page > 1;
  const canGoNext = page < pagination.totalPages;

  return (
    <div className="space-y-6">
      {/* Page heading */}
      <header className="text-center">
        <p className="text-sm text-muted-foreground">
          Administration
        </p>

        <h1 className="mt-1 text-2xl font-bold">
          User Management
        </h1>

        <p className="mt-2 text-sm text-muted-foreground">
          View users and manage customer and seller roles.
        </p>
      </header>

      {/* User summary cards */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Total users
            </p>

            <Users className="text-primary" size={20} />
          </div>

          <p className="mt-3 text-2xl font-bold">
            {pagination.total.toLocaleString("en-BD")}
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            Matching users
          </p>
        </div>

        <div className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Your account
            </p>

            <ShieldCheck className="text-primary" size={20} />
          </div>

          <p className="mt-3 text-lg font-bold">
            {currentUser?.name ?? "Administrator"}
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            Administrator access
          </p>
        </div>
      </section>

      {/* Search and role filters */}
      <section className="flex flex-col gap-3 rounded-xl border bg-card p-4 sm:flex-row">
        <div className="relative min-w-0 flex-1">
          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
          />

          <input
            type="search"
            value={search}
            onChange={(event) => changeSearch(event.target.value)}
            placeholder="Search by name or email..."
            aria-label="Search users"
            className="h-11 w-full rounded-lg border border-input bg-background pl-10 pr-3 text-sm outline-none focus:ring-2 focus:ring-ring"
          />
        </div>

        <select
          value={roleFilter}
          onChange={(event) => changeRoleFilter(event.target.value)}
          aria-label="Filter users by role"
          className="h-11 rounded-lg border border-input bg-background px-3 text-sm outline-none focus:ring-2 focus:ring-ring sm:w-48"
        >
          <option value="">All roles</option>
          <option value="CUSTOMER">Customers</option>
          <option value="SELLER">Sellers</option>
        </select>

        <button
          type="button"
          onClick={() => void loadUsers()}
          disabled={loading}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border px-4 text-sm font-medium transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-60"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />

          Refresh
        </button>
      </section>

      {/* Error message */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/5 p-4 text-sm"
        >
          <AlertCircle
            size={19}
            className="mt-0.5 shrink-0 text-destructive"
          />

          <p className="text-destructive">{error}</p>
        </div>
      )}

      {/* User table */}
      <section className="overflow-hidden rounded-xl border bg-card">
        <div className="flex flex-col gap-1 border-b p-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-semibold">
              Registered Users
            </h2>

            <p className="mt-1 text-xs text-muted-foreground">
              Manage account roles and view user information.
            </p>
          </div>

          <span className="text-sm text-muted-foreground">
            {pagination.total} user(s)
          </span>
        </div>

        {loading ? (
          <div className="flex min-h-52 items-center justify-center gap-3">
            <Loader2
              size={20}
              className="animate-spin text-primary"
            />

            <span className="text-sm text-muted-foreground">
              Loading users...
            </span>
          </div>
        ) : users.length === 0 ? (
          <div className="px-5 py-14 text-center">
            <UserRound
              size={32}
              className="mx-auto mb-3 text-muted-foreground"
            />

            <p className="font-medium">
              No users found
            </p>

            <p className="mt-1 text-sm text-muted-foreground">
              Try changing your search or role filter.
            </p>
          </div>
        ) : (
          <>
            {/* Responsive user cards */}
            <div className="divide-y">
              {users.map((item) => {
                const isCurrentUser = item.id === currentUser?.id;
                const isAdmin = item.role === "ADMIN";

                return (
                  <article
                    key={item.id}
                    className="flex flex-col gap-4 p-4 sm:p-5 lg:flex-row lg:items-center lg:justify-between"
                  >
                    <div className="flex min-w-0 items-start gap-3">
                      <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <UserRound size={19} />
                      </div>

                      <div className="min-w-0">
                        <p className="break-words font-semibold">
                          {item.name}

                          {isCurrentUser && (
                            <span className="ml-2 text-xs font-normal text-muted-foreground">
                              (You)
                            </span>
                          )}
                        </p>

                        <p className="break-all text-sm text-muted-foreground">
                          {item.email}
                        </p>

                        <div className="mt-2 flex flex-wrap items-center gap-2">
                          <RoleBadge role={item.role} />

                          <span className="text-xs text-muted-foreground">
                            Joined {formatDate(item.createdAt)}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 lg:justify-end">
                      <button
                        type="button"
                        onClick={() => void openUserDetails(item.id)}
                        className="inline-flex h-9 items-center gap-2 rounded-lg border px-3 text-sm font-medium hover:bg-muted"
                      >
                        <Eye size={15} />
                        Details
                      </button>

                      {/* Admin and current account roles cannot be changed. */}
                      {!isAdmin && !isCurrentUser && (
                        <select
                          value={item.role}
                          disabled={updatingId === item.id}
                          onChange={(event) =>
                            void updateUserRole(
                              item,
                              event.target.value as "CUSTOMER" | "SELLER",
                            )
                          }
                          aria-label={`Change role for ${item.name}`}
                          className="h-9 max-w-full rounded-lg border border-input bg-background px-2 text-sm outline-none focus:ring-2 focus:ring-ring disabled:opacity-50"
                        >
                          <option value="CUSTOMER">
                            Customer
                          </option>

                          <option value="SELLER">
                            Seller
                          </option>
                        </select>
                      )}

                      {updatingId === item.id && (
                        <Loader2
                          size={17}
                          className="animate-spin text-primary"
                        />
                      )}
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Pagination controls */}
            <div className="flex flex-col gap-3 border-t p-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-muted-foreground">
                Page {pagination.page} of {pagination.totalPages}
                {" · "}
                {pagination.total} total users
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={!canGoPrevious || loading}
                  onClick={() =>
                    setPage((current) => Math.max(1, current - 1))
                  }
                  className="inline-flex h-9 items-center gap-1 rounded-lg border px-3 text-sm font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ChevronLeft size={16} />
                  Previous
                </button>

                <button
                  type="button"
                  disabled={!canGoNext || loading}
                  onClick={() =>
                    setPage((current) =>
                      Math.min(pagination.totalPages, current + 1),
                    )
                  }
                  className="inline-flex h-9 items-center gap-1 rounded-lg border px-3 text-sm font-medium hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Next
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>
          </>
        )}
      </section>

      {/* User details panel */}
      {(detailsLoading || detailsError || selectedUser) && (
        <section className="rounded-xl border bg-card p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-semibold">
              User Details
            </h2>

            <button
              type="button"
              onClick={closeUserDetails}
              className="rounded-lg border px-3 py-1.5 text-sm hover:bg-muted"
            >
              Close
            </button>
          </div>

          {detailsLoading && (
            <div className="flex items-center gap-2 py-8 text-sm text-muted-foreground">
              <Loader2 size={18} className="animate-spin" />
              Loading user details...
            </div>
          )}

          {detailsError && (
            <p role="alert" className="py-5 text-sm text-destructive">
              {detailsError}
            </p>
          )}

          {selectedUser && (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-xs text-muted-foreground">
                  Name
                </p>

                <p className="mt-1 font-medium">
                  {selectedUser.name}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  Email
                </p>

                <p className="mt-1 break-all font-medium">
                  {selectedUser.email}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  Role
                </p>

                <div className="mt-1">
                  <RoleBadge role={selectedUser.role} />
                </div>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  Joined
                </p>

                <p className="mt-1 font-medium">
                  {formatDate(selectedUser.createdAt)}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  Products
                </p>

                <p className="mt-1 font-medium">
                  {selectedUser._count?.products ?? 0}
                </p>
              </div>

              <div>
                <p className="text-xs text-muted-foreground">
                  Orders
                </p>

                <p className="mt-1 font-medium">
                  {selectedUser._count?.orders ?? 0}
                </p>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

// Protect the page so only administrators can access user management.
export default function AdminUsersPage() {
  return (
    <ProtectedRoute allowedRoles={["ADMIN"]}>
      <AdminUsersContent />
    </ProtectedRoute>
  );
}