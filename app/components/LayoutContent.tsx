"use client";

import { useRouter, usePathname } from "next/navigation";
import { ReactNode, useEffect, useRef } from "react";

interface LayoutContentProps {
  children: ReactNode;
}

export function LayoutContent({ children }: LayoutContentProps) {
  const pathname = usePathname();
  const router = useRouter();
  const previousPathRef = useRef<string | null>(pathname);

  useEffect(() => {
    const prevPath = previousPathRef.current;
    const isLeavingProfile =
      prevPath?.startsWith("/profile") && !pathname?.startsWith("/profile");

    if (isLeavingProfile) {
      // Revalidate server data without a full page reload.
      // This re-fetches Server Components and invalidates the Next.js
      // router cache — equivalent to a soft refresh, not a navigation.
      router.refresh();
    }

    previousPathRef.current = pathname;
  }, [pathname, router]);

  return (
    <main className="header-safe-area">
      <div className="w-full">{children}</div>
    </main>
  );
}
