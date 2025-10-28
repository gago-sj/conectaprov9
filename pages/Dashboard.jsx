import React from "react";
import LayoutMain from "@/layout/main";
import Categorias from "@/components/Categorias";

export default function Page() {
  return (
    <LayoutMain title="Dashboard" desc="Painel administrativo e de controle.">
      <div className="card">
        <p>Conteúdo da página Dashboard.</p>
      </div>
      <Categorias />
    </LayoutMain>
  );
}
