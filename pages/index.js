import React from "react";
import LayoutMain from "@/layout/main";
import Categorias from "@/components/Categorias";

export default function Page() {
  return (
    <LayoutMain title="Início" desc="Bem-vindo à plataforma ConectaPro.">
      <div className="card">
        <p>Conteúdo da página Início.</p>
      </div>
      <Categorias />
    </LayoutMain>
  );
}
