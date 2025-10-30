"use client";

import { useSelector } from "react-redux";
import { usePathname, useRouter } from "next/navigation";
import { useEffect } from "react";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const { user } = useSelector((state: any) => state.auth);
  const isAuthenticated = Boolean(user);

  const publicRoutes = new Set(["/signin", "/signup"]);

  useEffect(() => {
    if (!isAuthenticated && !publicRoutes.has(pathname)) {
      router.push("/signin");
    }

    if (isAuthenticated && publicRoutes.has(pathname)) {
      router.push("/");
    }
  }, [isAuthenticated, pathname, router]);

  return <>{children}</>;
}
