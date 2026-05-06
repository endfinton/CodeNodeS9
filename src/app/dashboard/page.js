import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, ensureAuthSetup } from "@/lib/auth";
import DashboardLogout from "./DashboardLogout";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  await ensureAuthSetup();

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/login");

  return (
    <main className="container">
      <div className="bg-gradient"></div>

      <section className="hero" style={{ height: "auto", minHeight: "100vh", paddingTop: "8rem" }}>
        <h1 className="fade-in delay-1" style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)" }}>
          Hola, <span className="highlight">{session.user.name}</span>
        </h1>

        <p className="description fade-in delay-2">
          Email asociado: {session.user.email}
        </p>

        <div className="fade-in delay-3" style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
          <Link href="/" className="cta-button" style={{
            background: "var(--glass)",
            color: "var(--foreground)",
            border: "1px solid var(--glass-border)",
            padding: "1rem 1.5rem",
            marginTop: "2rem"
          }}>
            Volver al inicio
          </Link>
          <Link href="/perfil" className="cta-button" style={{
            background: "var(--glass)",
            color: "var(--foreground)",
            border: "1px solid var(--glass-border)",
            padding: "1rem 1.5rem",
            marginTop: "2rem"
          }}>
            Perfil
          </Link>
          <DashboardLogout />
        </div>
      </section>
    </main>
  );
}
