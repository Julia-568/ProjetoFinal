import "./home.css";

import Header from "../components/header/header";

import Image from "next/image";

import {
  Play,
  Info,
} from "lucide-react";

export default function Home() {
  return (
    <div className="container">

      <Header />

      {/* BANNER */}
      <section className="banner">

        <Image
          src="/capa.png"
          alt="Interstellar"
          fill
          className="banner-image"
        />

        <div className="overlay"></div>

        <div className="banner-content">

          <h1>INTERESTELLAR</h1>

          <p>
            Um grupo de astronautas atravessa um buraco de minhoca
            em busca de um novo planeta para salvar a humanidade.
          </p>

          <div className="buttons">

            <a
              href="https://www.youtube.com/watch?v=i6avfCqKcQo"
              target="_blank"
              rel="noreferrer"
              className="watch-btn"
            >
              <Play size={20} />
              Assistir
            </a>

            <a
              href="https://www.adorocinema.com/filmes/filme-114782/"
              target="_blank"
              rel="noreferrer"
              className="info-btn"
            >
              <Info size={20} />
              Mais info
            </a>
          </div>
        </div>
      </section>

      {/* EM ALTA */}
      <section className="trending">

        <h2>EM ALTA AGORA</h2>

        <div className="movies-grid">

          <Image
            src="/batman.webp"
            alt="Batman"
            width={200}
            height={250}
            className="movie-card"
          />

          <Image
            src="/guardioes.jpg"
            alt="Guardiões da Galaxia"
            width={200}
            height={250}
            className="movie-card"
          />

          <Image
            src="/caramelo.webp"
            alt="Caramelo"
            width={200}
            height={250}
            className="movie-card"
          />

          <Image
            src="/valente.jpg"
            alt="Velente"
            width={200}
            height={250}
            className="movie-card"
          />

          <Image
            src="/panico.jpg"
            alt="Caramelo"
            width={200}
            height={250}
            className="movie-card"
          />

          <Image
            src="/grogu.webp"
            alt="Mandaloriano e o Grogu"
            width={200}
            height={250}
            className="movie-card"
          />

          <Image
            src="/empregada.jpg"
            alt="Empregada"
            width={200}
            height={250}
            className="movie-card"
          />
        </div>

        <br/>
        <br/>

        <div className="movies-grid">

          <Image
            src="/jurassic.jpg"
            alt="Jurassic Park"
            width={200}
            height={250}
            className="movie-card"
          />

          <Image
            src="/lastUs.jpg"
            alt="The Last of Us"
            width={200}
            height={250}
            className="movie-card"
          />

          <Image
            src="/up.jpg"
            alt="UP: Altas Aventuras"
            width={200}
            height={250}
            className="movie-card"
          />

          <Image
            src="/thor.jpg"
            alt="Thor Rognarok"
            width={200}
            height={250}
            className="movie-card"
          />

          <Image
            src="/superMan.png"
            alt="SuperMan"
            width={200}
            height={250}
            className="movie-card"
          />

          <Image
            src="/voltaFuturo.webp"
            alt="De Volta para o Futuro"
            width={200}
            height={250}
            className="movie-card"
          />

          <Image
            src="/minecraft.jpg"
            alt="Minecraft"
            width={200}
            height={250}
            className="movie-card"
          />
        </div>
      </section>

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
  );
}