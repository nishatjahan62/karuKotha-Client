import type { Metadata } from "next";
import { Suspense } from "react";
import { AuthFormSkeleton } from "@/components/auth/AuthFormSkeleton";
import { AuthShell } from "@/components/auth/AuthShell";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = {
  title: "Create Account | KaruKotha",
  description:
    "Create a KaruKotha customer account to shop handmade crafts and traditional artistry.",
};

export default function RegisterPage() {
  return (
    <AuthShell
      eyebrow="Join KaruKotha"
      title="Create your account"
      description="Save your details, follow your orders, and become part of a community that values handmade craft."
    >
      <Suspense fallback={<AuthFormSkeleton />}>
        <RegisterForm />
      </Suspense>
    </AuthShell>
  );
}
