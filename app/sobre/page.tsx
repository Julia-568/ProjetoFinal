import Header from "@/components/header/header";
import "./sobre.css";

export default function Sobre() {
  return (
    <main className="sobre-container">

      <Header/>
      
      {/* TÍTULO */}
      <section className="sobre-titulo">
        <h1 className="titulo-principal">
          CINEMAX
        </h1>

        <p className="subtitulo">
          Sua plataforma de streaming cinematográfico premium
        </p>
      </section>

      {/* HISTÓRIA */}
      <section className="historia">
        <h2 className="historia-titulo">
          NOSSA HISTÓRIA
        </h2>

        <div className="historia-conteudo">
          
          {/* TEXTO ESQUERDA */}
          <div className="texto-coluna">
            <p>
              Fundada em 2026, a CineMax nasceu da paixão pelo
              cinema e do desejo de tornar grandes filmes
              acessíveis a todos. Nossa missão é celebrar a
              sétima arte em sua forma mais pura.
            </p>

            <p className="paragrafo-espaco">
              Acreditamos que cada filme conta uma história
              única, e que essas histórias têm o poder de nos
              transformar, nos inspirar e nos conectar com a
              humanidade.
            </p>
          </div>

          {/* TEXTO DIREITA */}
          <div className="texto-coluna">
            <p>
              Com uma curadoria cuidadosa, selecionamos apenas
              os melhores títulos do cinema mundial. De clássicos
              atemporais a produções independentes inovadoras,
              nossa biblioteca é um tesouro para cinéfilos.
            </p>

            <p className="paragrafo-espaco">
              Hoje, servimos milhões de espectadores ao redor do
              mundo, mantendo sempre nosso compromisso com a
              qualidade e a paixão pelo cinema.
            </p>
          </div>
        </div>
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
    </main>
  );
}