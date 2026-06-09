import "./filmes.css";
import Image from "next/image";
import Header from "@/components/header/header";


export default function Filmes () {
    const filmes = [
    

    {
      titulo: 'TOP GUN',
      genero: 'Ação',
      ano: '2022',
      nota: '8.2',
      imagem: '/topgun.jpg',
    },

    {
      titulo: '+VELOZES +FURIOSOS',
      genero: 'Ação/Crime',
      ano: '2003',
      nota: '6.0',
      imagem: '/Velozes_Furiosos.webp',
    },

    {
      titulo: 'HARRY POTTER E A PEDRA FILOSOFAL',
      genero: 'Infantil/Fantasia',
      ano: '2001',
      nota: '7.7',
      imagem: '/harry-potter-e-a-pedra-filosofal.jpg',
    },

    {
      titulo: 'CAPITÃO AMÉRICA: GUERRA CIVIL',
      genero: 'Ação/Aventura',
      ano: '2016',
      nota: '9.5',
      imagem: '/civilwar.webp',
    },

    {
      titulo: 'O SEGREDO DOS ANIMAIS',
      genero: 'Comédia/Aventura',
      ano: '2006',
      nota: '5.7',
      imagem: '/segredo-dos-animais.jpg',
    },

    {
      titulo: 'SHREK',
      genero: 'Comédia/Fantasia',
      ano: '2001',
      nota: '7.9',
      imagem: '/shrek.jpg',
    },

    {
      titulo: 'JOGOS VORAZES - EM CHAMAS',
      genero: 'Ação/Ficção científica',
      ano: '2013',
      nota: '9.5',
      imagem: '/jogosvorazes.jpg',
    },

    {
      titulo: 'JURASSIC WORLD: RECOMEÇO',
      genero: 'Ação/Ficção científica',
      ano: '2025',
      nota: '7.0',
      imagem: '/jurassic.jpeg',
    },

    {
      titulo: 'PÂNICO',
      genero: 'Terror/Mistério',
      ano: '1996',
      nota: '9.2',
      imagem: '/scream.png',
    },

    {
      titulo: 'TURBO',
      genero: 'Esporte/Aventura',
      ano: '2013',
      nota: '6.4',
      imagem: '/turbo.jpg',
    },

     {
      titulo: 'GUERRA NAS ESTRELAS: O ATAQUE DOS CLONES',
      genero: 'Infantil/Ação',
      ano: '2002',
      nota: '6.6',
      imagem: '/images.jpg',
    },

    {
      titulo: 'MINHA MÃE É UMA PEÇA 3',
      genero: 'Comédia',
      ano: '2019',
      nota: '7.2',
      imagem: '/minha-mae-e-uma-peca-.jpg',
    },
  ];

    return (
    <div className="container">

        <Header></Header>

        {/* TITULO */}
        <div className="title-section">
            <div className="title-row">
                <h1>FILMES</h1>
            </div>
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