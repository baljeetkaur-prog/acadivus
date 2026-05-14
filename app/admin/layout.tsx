"use client";

import Cookies from "js-cookie";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  useEffect(() => {
    const auth = Cookies.get("acadivus_admin");

    if (!auth) {
      router.replace("/admin/login");
    }
  }, []);

  return <>{children}</>;
}