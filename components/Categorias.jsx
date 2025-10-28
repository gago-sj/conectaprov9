import React from "react";

export default function Categorias() {
  const lista = [
    { titulo: "Construção e Reforma", itens: ["Pedreiro", "Pintura", "Gesso"] },
    { titulo: "Tecnologia", itens: ["Automação", "Marketing", "Criação de Site"] }
  ];
  return (
    <div>
      <h2>Categorias em destaque</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: "1rem" }}>
        {lista.map((cat, i) => (
          <div className="card" key={i}>
            <h3>{cat.titulo}</h3>
            <ul>
              {cat.itens.map((item, j) => (
                <li key={j}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}
