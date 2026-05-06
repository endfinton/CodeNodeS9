"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

const inputStyle = {
  width: "100%",
  padding: "1rem",
  background: "rgba(255,255,255,0.05)",
  border: "1px solid var(--glass-border)",
  borderRadius: "12px",
  color: "white",
  fontSize: "1rem",
};

export default function RegistroPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const router = useRouter();

  const handleSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const { error } = await authClient.signUp.email({
        name,
        email,
        password,
      });

      if (error) {
        setMessage(error.message || "No se pudo crear la cuenta");
        return;
      }

      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      setMessage("No se pudo crear la cuenta");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="container">
      <div className="bg-gradient"></div>

      <section className="hero" style={{ height: "auto", minHeight: "100vh", paddingTop: "8rem" }}>
        <div className="fade-in delay-1">
          <Link href="/" className="badge" style={{ cursor: "pointer", marginBottom: "1rem", display: "inline-block" }}>
            ← Volver al inicio
          </Link>
        </div>

        <h1 className="fade-in delay-2" style={{ fontSize: "clamp(2.5rem, 8vw, 4rem)" }}>
          Crear <span className="highlight">Cuenta</span>
        </h1>

        <form onSubmit={handleSubmit} className="fade-in delay-3" style={{
          width: "100%",
          maxWidth: "480px",
          background: "var(--glass)",
          padding: "3rem",
          borderRadius: "30px",
          border: "1px solid var(--glass-border)",
          backdropFilter: "blur(20px)",
          marginTop: "2rem",
        }}>
          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--muted)" }}>Nombre</label>
            <input type="text" value={name} onChange={(event) => setName(event.target.value)} required autoComplete="name" style={inputStyle} />
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--muted)" }}>Email</label>
            <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} required autoComplete="email" style={inputStyle} />
          </div>

          <div style={{ marginBottom: "2rem" }}>
            <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--muted)" }}>Password</label>
            <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} required autoComplete="new-password" minLength={8} style={inputStyle} />
          </div>

          <button type="submit" disabled={loading} className="cta-button" style={{ width: "100%", padding: "1rem", marginTop: "1rem" }}>
            {loading ? "Creando..." : "Crear cuenta"}
          </button>

          {message && <p style={{ marginTop: "1.5rem", textAlign: "center", color: "#ef4444" }}>{message}</p>}

          <p style={{ marginTop: "1.5rem", textAlign: "center", color: "var(--muted)" }}>
            Ya tienes cuenta? <Link href="/login" className="highlight">Inicia sesion</Link>
          </p>
        </form>
      </section>
    </main>
  );
}
