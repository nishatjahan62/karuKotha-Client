"use client";

import { useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export function GoogleLinkResultHandler() {
  const searchParams = useSearchParams();
  const router = useRouter();

  useEffect(() => {
    const result = searchParams.get("link");

    if (!result) return;

    if (result === "success") {
      window.dispatchEvent(
        new CustomEvent("google-link-success"),
      );
    } else {
      window.dispatchEvent(
        new CustomEvent("google-link-error", {
          detail: result,
        }),
      );
    }

    const url = new URL(window.location.href);
    url.searchParams.delete("link");

    router.replace(url.pathname + url.search + url.hash);
  }, [searchParams, router]);

  return null;
}