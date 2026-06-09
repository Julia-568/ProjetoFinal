"use client";

import { useState } from "react";
import { Bebas_Neue, Belanosima } from "next/font/google";
import "./pesquisar.css";
import Header from "@/components/header/header";
import { filmes } from "@/app/data/filme";

const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
});

const belanosima = Belanosima({
  weight: "400",
  subsets: ["latin"],
});

export default function Pesquisar() {
  const [busca, setBusca] = useState("");

  // Filtro corrigido e protegido contra valores vazios ou nulos
  const SampleFilmesFiltrados = filmes.filter((filme) => {
    const termoBusca = busca.toLowerCase();
    const tituloFilme = filme.titulo ? filme.titulo.toLowerCase() : "";
    const generoFilme = filme.genero ? filme.genero.toLowerCase() : "";

    return tituloFilme.includes(termoBusca) || generoFilme.includes(termoBusca);
  });

  return (
    <main className="page">
      <Header />

      <div className="searchContainer">
        <div className="card">
          <h1 className={bebasNeue.className}>
            PESQUISAR FILMES
          </h1>

          <input
            className={belanosima.className}
            type="text"
            placeholder="Digite o nome do filme ou gênero"
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
          />

          <div className="resultadoPesquisa">
            {SampleFilmesFiltrados.length > 0 ? (
              SampleFilmesFiltrados.map((filme) => (
                <div key={filme.id} className="filmeCard">
                  <img src={filme.imagem} alt={filme.titulo} />
                  <h3>{filme.titulo}</h3>
                  <p>{filme.genero}</p>
                  <p>{filme.ano}</p>
                  <p>⭐ {filme.nota}</p>
                </div>
              ))
            ) : (
              <p className={belanosima.className} style={{ gridColumn: "1 / -1", textAlign: "center", marginTop: "20px" }}>
                Nenhum filme encontrado para essa busca.
              </p>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}