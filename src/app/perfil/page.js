import { headers } from "next/headers";
import Link from "next/link";
import { redirect } from "next/navigation";
import { auth, ensureAuthSetup } from "@/lib/auth";
import PerfilForm from "./PerfilForm";

export const dynamic = "force-dynamic";

export default async function PerfilPage() {
  await ensureAuthSetup();

  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session) redirect("/login");

  return (
    <main className="container">
      <div className="bg-gradient"></div>

      <section className="hero" style={{ height: "auto", minHeight: "100vh", paddingTop: "8rem" }}>
        <div className="fade-in delay-1">
          <Link
            href="/dashboard"
            className="badge"
            style={{ cursor: "pointer", marginBottom: "1rem", display: "inline-block" }}
          >
            Volver a Dashboard
          </Link>
        </div>

        <h1 className="fade-in delay-2" style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)" }}>
          Mi <span className="highlight">Perfil</span>
        </h1>

        <p className="description fade-in delay-2" style={{ marginBottom: "2rem" }}>
          Email: {session.user.email}
        </p>

        <PerfilForm initialName={session.user.name || ""} />
      </section>
    </main>
  );
}
