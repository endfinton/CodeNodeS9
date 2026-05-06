"use client";

import { useState } from "react";

export default function PerfilForm({ initialName }) {
  const [name, setName] = useState(initialName);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/portfolio/api/perfil", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name }),
      });

      if (!response.ok) {
        setMessage("No se pudo actualizar nombre");
        return;
      }

      const data = await response.json();
      setName(data.name || "");
      setMessage("Nombre actualizado");
    } catch {
      setMessage("Error de conexion");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="fade-in delay-3"
      style={{
        width: "100%",
        maxWidth: "600px",
        background: "var(--glass)",
        padding: "3rem",
        borderRadius: "30px",
        border: "1px solid var(--glass-border)",
        backdropFilter: "blur(20px)",
      }}
    >
      <label style={{ display: "block", marginBottom: "0.5rem", color: "var(--muted)" }}>
        Nombre
      </label>

      <input
        type="text"
        value={name}
        onChange={(event) => setName(event.target.value)}
        maxLength={80}
        required
        style={{
          width: "100%",
          padding: "1rem",
          background: "rgba(255,255,255,0.05)",
          border: "1px solid var(--glass-border)",
          borderRadius: "12px",
          color: "white",
          fontSize: "1rem",
        }}
      />

      <button type="submit" disabled={loading} className="cta-button" style={{ width: "100%" }}>
        {loading ? "Guardando..." : "Guardar nombre"}
      </button>

      {message ? (
        <p style={{ marginTop: "1rem", color: "var(--muted)" }}>{message}</p>
      ) : null}
    </form>
  );
}
