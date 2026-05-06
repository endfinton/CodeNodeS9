import Link from 'next/link'
import { headers } from "next/headers";
import { auth, ensureAuthSetup } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function Home() {
  await ensureAuthSetup();

  const session = await auth.api.getSession({
    headers: await headers(),
  });
  const userName = session?.user?.name || "INVITADO";

  return (
    <main className="container">
      <div className="bg-gradient"></div>

      <section className="hero">
        <div className="fade-in delay-1">
          <p style={{ color: 'var(--muted)', fontSize: '1.1rem', marginBottom: '1rem' }}>
            Hola <span className="highlight">{userName}</span>!
          </p>
          <span className="badge">Disponible para nuevos proyectos</span>
        </div>

        <h1 className="fade-in delay-2">
          Luis <span className="highlight">Lluy</span>
        </h1>

        <p className="description fade-in delay-3">
          Estudiante desarrollador <span className="highlight">DAM/DAW</span>.
          Apasionado por crear experiencias digitales modernas, eficientes y visualmente impactantes.
        </p>

        <div className="fade-in delay-3" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <Link href="/proyectos" className="cta-button">
            Mis Proyectos
          </Link>
          <Link href="/dashboard" className="cta-button" style={{
            background: 'var(--glass)',
            color: 'var(--foreground)',
            border: '1px solid var(--glass-border)'
          }}>
            Dashboard
          </Link>
        </div>
      </section>

      {/* Visual element */}
      <div style={{
        position: 'absolute',
        top: '50%',
        right: '10%',
        width: '300px',
        height: '300px',
        background: 'var(--accent)',
        filter: 'blur(150px)',
        borderRadius: '50%',
        opacity: '0.3',
        zIndex: -1
      }}></div>
    </main>
  )
}
