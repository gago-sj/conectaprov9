import React from "react";
import LayoutMain from "@/layout/main";
import Categorias from "@/components/Categorias";

export default function Page() {
  return (
    <LayoutMain title="Contato" desc="Fale com a equipe ConectaPro.">
      <div className="card">
        <p>Conteúdo da página Contato.</p>
      </div>
      <Categorias />
    </LayoutMain>
  );
}
