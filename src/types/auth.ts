export const USER_ROLES = ["CUSTOMER", "SELLER", "ADMIN"] as const;

export type UserRole = (typeof USER_ROLES)[number];

export interface AuthUser {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly role: UserRole;
}

export interface AuthSession {
  readonly accessToken: string;
  readonly user: AuthUser;
}

export interface LoginInput {
  readonly email: string;
  readonly password: string;
}

export interface RegisterInput extends LoginInput {
  readonly name: string;
}

export const ROLE_LABEL: Record<UserRole, string> = {
  CUSTOMER: "Customer",
  SELLER: "Seller",
  ADMIN: "Administrator",
};

export const ROLE_HOME_PATH: Record<UserRole, string> = {
  CUSTOMER: "/customer",
  SELLER: "/seller",
  ADMIN: "/admin",
};
