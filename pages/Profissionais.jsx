import React from "react";
import LayoutMain from "@/layout/main";
import Categorias from "@/components/Categorias";

export default function Page() {
  return (
    <LayoutMain title="Profissionais" desc="Encontre profissionais verificados.">
      <div className="card">
        <p>Conteúdo da página Profissionais.</p>
      </div>
      <Categorias />
    </LayoutMain>
  );
}
