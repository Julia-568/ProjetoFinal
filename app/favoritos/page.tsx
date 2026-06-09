import "./favoritos.css";
import Image from "next/image";
import Header from "@/components/header/header";


export default function Favoritos () {
    const filmes = [
    {
      titulo: 'VELOZES E FURIOSOS 5: OPERAÇÃO RIO',
      genero: 'Ação/Crime',
      ano: '2011',
      nota: '9.2',
      imagem: '/fastfive.png',
    },

    {
      titulo: 'HARRY POTTER E O PRISIONEIRO DE AZKABAN',
      genero: 'Aventura/Fantasia',
      ano: '2004',
      nota: '9.4',
      imagem: '/harrypotter.jpg',
    },

    {
      titulo: 'CAPITÃO AMÉRICA: GUERRA CIVIL',
      genero: 'Ação/Aventura',
      ano: '2016',
      nota: '9.5',
      imagem: '/civilwar.webp',
    },

    {
      titulo: 'MAMMA MIA!',
      genero: 'Musical/Comédia',
      ano: '2008',
      nota: '9.1',
      imagem: '/mammamia1.webp',
    },

    {
      titulo: 'GUERRA MUNDIAL Z',
      genero: 'Terror/Ação',
      ano: '2013',
      nota: '9.2',
      imagem: '/guerramundial.jpg',
    },

    {
      titulo: 'JOGOS VORAZES - EM CHAMAS',
      genero: 'Ação/Ficção científica',
      ano: '2013',
      nota: '9.5',
      imagem: '/jogosvorazes.jpg',
    },

    {
      titulo: 'MAZE RUNNER: CORRER OU MORRER',
      genero: 'Ficção científica/Ação',
      ano: '2014',
      nota: '9.4',
      imagem: '/mazerun.jpg',
    },

    {
      titulo: 'PÂNICO',
      genero: 'Terror/Mistério',
      ano: '1996',
      nota: '9.2',
      imagem: '/scream.png',
    },

    {
      titulo: 'AS BRANQUELAS',
      genero: 'Comédia/Crime',
      ano: '2004',
      nota: '9.4',
      imagem: '/branquelas.avif',
    },
  ];

    return (
    <div className="container">

        <Header></Header>

        {/* TITULO */}
        <div className="title-section">
            <div className="title-row">
                <h1>❤️ MEUS FAVORITOS</h1>
            </div>
            <p>9 filmes salvos</p>
        </div>

        <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '50px',
        }}
      >
        {filmes.map((filme, index) => (
          <div key={index}>
            <img
              src={filme.imagem}
              alt={filme.titulo}
              style={{
                width: '100%',
                height: '220px',
                objectFit: 'cover',
                borderRadius: '6px',
              }}
            />

            <h2
              style={{
                marginTop: '18px',
                fontSize: '30px',
                fontWeight: 'bold',
                textTransform: 'uppercase',
              }}
            >
              {filme.titulo}
            </h2>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: '12px',
                fontSize: '20px',
                color: 'gray',
              }}
            >
              <span>{filme.genero}</span>

              <span>{filme.ano}</span>

              <span
                style={{
                  color: 'red',
                  fontWeight: 'bold',
                }}
              >
                ⭐ {filme.nota}
              </span>
            </div>
          </div>
        ))}
      </section>

      {/* FOOTER */}
      <footer
        style={{
          marginTop: '70px',
          borderTop: '1px solid #333',
          paddingTop: '20px',
          display: 'flex',
          justifyContent: 'space-between',
        }}
      >
        <h3>CINEMAX</h3>

        <p
          style={{
            color: 'gray',
          }}
        >
          © 2026 CineMax. Todos os direitos reservados.
        </p>
      </footer>
    </div>

)}