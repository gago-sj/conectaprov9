import React from "react";
import Link from "next/link";

export default function LayoutMain({ title, desc, children }) {
  return (
    <>
      <nav>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <div>🔗 ConectaPro</div>
          <div style={{ display: "flex", gap: "1rem" }}>
            <Link href="/">Início</Link>
            <Link href="/Profissionais">Profissionais</Link>
            <Link href="/SolicitarOrcamento">Orçamento</Link>
            <Link href="/BuscarProjetos">Projetos</Link>
            <Link href="/Dashboard">Dashboard</Link>
          </div>
        </div>
      </nav>
      <main style={{ padding: "2rem" }}>
        {title && <h1>{title}</h1>}
        {desc && <p>{desc}</p>}
        {children}
      </main>
      <footer style={{ textAlign: "center", padding: "2rem", color: "#aaa" }}>
        ConectaPro © {new Date().getFullYear()}
      </footer>
    </>
  );
}
