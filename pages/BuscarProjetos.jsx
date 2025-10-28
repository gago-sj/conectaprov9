import React from "react";
import LayoutMain from "@/layout/main";
import Categorias from "@/components/Categorias";

export default function Page() {
  return (
    <LayoutMain title="Projetos disponíveis" desc="Veja oportunidades de trabalho abertas agora.">
      <div className="card">
        <p>Conteúdo da página Projetos disponíveis.</p>
      </div>
      <Categorias />
    </LayoutMain>
  );
}
