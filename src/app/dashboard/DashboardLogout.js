"use client";

import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

export default function DashboardLogout() {
  const router = useRouter();

  const handleLogout = async () => {
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  };

  return (
    <button type="button" onClick={handleLogout} className="cta-button" style={{ padding: "1rem 1.5rem", marginTop: "2rem" }}>
      Cerrar sesión
    </button>
  );
}
