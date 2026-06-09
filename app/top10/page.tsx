import "./top10.css";
import Image from "next/image";
import {
  TrendingUp,
  Star
} from "lucide-react";

import Header from "@/components/header/header";

export default function Top10Page() {
  return (
    <div className="container">

      <Header />


      {/* TITULO */}
      <div className="title-section">
        <div className="title-row">
          <TrendingUp color="red" size={80} />
          <h1>TOP 10</h1>
        </div>

        <p>Os filmes mais assistidos agora</p>
      </div>

      {/* LISTA */}
      <div className="movies">

        {/* FILME 1 */}
        <div className="movie-card">
          <h2 className="rank">1</h2>

          <Image
            src="/reiLeao.jpg"
            alt="O Rei Leão"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>O REI LEÃO</h3>
            <p>
              Um jovem leão precisa assumir seu lugar como rei da savana
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>9.4</span>
            </div>
          </div>
        </div>

        {/* FILME 2 */}
        <div className="movie-card">
          <h2 className="rank">2</h2>

          <Image
            src="/matrixTop.jpg"
            alt="Matrix"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>MATRIX</h3>
            <p>
              Um programador descobre que vive em uma realidade simulada
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>9.4</span>
            </div>
          </div>
        </div>

        {/* FILME 3 */}
        <div className="movie-card">
          <h2 className="rank">3</h2>

          <Image
            src="/star-wars.jpg"
            alt="Star Wars"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>STAR WARS</h3>
            <p>
              Saga espacial que acompanha a luta entre Jedi e Sith pela galáxia
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>9.2</span>
            </div>
          </div>
        </div>

        {/* FILME 4 */}
        <div className="movie-card">
          <h2 className="rank">4</h2>

          <Image
            src="/jurassicPark.webp"
            alt="Jurassic Park"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>JURASSIC PARK</h3>
            <p>
              Cientistas criam um parque temático com dinossauros clonados
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>9.1</span>
            </div>
          </div>
        </div>

        {/* FILME 5 */}
        <div className="movie-card">
          <h2 className="rank">5</h2>

          <Image
            src="/titanic.jpg"
            alt="Titanic"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>TITANIC</h3>
            <p>
              Um romance inesquecível em meio a uma tragédia histórica
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>9.0</span>
            </div>
          </div>
        </div>

        {/* FILME 6 */}
        <div className="movie-card">
          <h2 className="rank">6</h2>

          <Image
            src="/et.jpg"
            alt="E.T."
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>E.T: O EXTRATERRESTRE</h3>
            <p>
              A amizade entre um garoto e um extraterrestre perdido na Terra
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>8.9</span>
            </div>
          </div>
        </div>

        {/* FILME 7 */}
        <div className="movie-card">
          <h2 className="rank">7</h2>

          <Image
            src="/harry-potter-e-a-pedra-filosofal.jpg"
            alt="Harry Potter"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>HARRY POTTER</h3>
            <p>
              Um garoto descobre que é um bruxo e ingressa em uma escola de magia
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>8.8</span>
            </div>
          </div>
        </div>

        {/* FILME 8 */}
        <div className="movie-card">
          <h2 className="rank">8</h2>

          <Image
            src="/avengers.webp"
            alt="Avengers"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>OS VINGADORES</h3>
            <p>
              Os maiores heróis da Marvel unem forças para salvar a Terra
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>8.8</span>
            </div>
          </div>
        </div>

        {/* FILME 9 */}
        <div className="movie-card">
          <h2 className="rank">9</h2>

          <Image
            src="/frozen.jpg"
            alt="Frozen"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>FROZEN</h3>
            <p>
              Duas irmãs enfrentam desafios para salvar seu reino de um inverno eterno
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>8.7</span>
            </div>
          </div>
        </div>

        {/* FILME 10 */}
        <div className="movie-card">
          <h2 className="rank">10</h2>

          <Image
            src="/avatar.jpg"
            alt="Avatar"
            width={260}
            height={140}
            className="movie-image"
          />

          <div className="movie-info">
            <h3>AVATAR</h3>
            <p>
              Um ex-fuzileiro explora o planeta Pandora e se envolve em um conflito entre humanos e nativos
            </p>

            <div className="rating">
              <Star fill="red" color="red" size={22} />
              <span>8.5</span>
            </div>
          </div>
        </div>

      </div>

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