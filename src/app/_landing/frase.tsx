import { EntrarNaEstetica } from "@/front/landing/entrar-na-estetica";
import { Revelar } from "./revelar";

// Frase de abertura, logo abaixo do video do topo (heroi.tsx): titulo
// principal da pagina (h1), frase e os dois botoes a esquerda; o video de
// novo a direita, agora com controles, para quem rolou antes de ver ate o fim.
// No celular a frase vem em cima e o video embaixo.
export function Frase() {
  return (
    <section
      id="inicio"
      aria-labelledby="titulo"
      className="landing-tela grid items-center pt-22 pb-12"
    >
      {/* Mais larga que o landing-wrap (72rem) das outras secoes: o video
          ganha espaco e a frase encosta mais na esquerda. */}
      <div className="mx-auto w-full max-w-[96rem] px-4 sm:px-8 lg:px-12">
        <div className="grid w-full items-center gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-14">
          <Revelar className="grid justify-items-center gap-6 text-center lg:justify-items-start lg:text-left">
            <h1
              id="titulo"
              className="max-w-[40rem] text-[clamp(2.2rem,4.2vw,3.6rem)] leading-[1.07] font-extrabold tracking-tight text-balance"
            >
              A agenda da sua estética{" "}
              <span className="text-landing-glow">no ar</span>, com o cliente
              marcando sozinho.
            </h1>
            <p className="max-w-[34rem] text-lg text-[#e4e4e7]">
              <mark className="bg-transparent bg-[linear-gradient(transparent_60%,rgba(37,99,235,0.6)_60%)] px-0.5 font-bold text-landing-ink">
                Preço certo, horário livre e PIX
              </mark>{" "}
              no mesmo lugar, com o logo e a cor da sua estética.
            </p>
            <div className="flex flex-wrap justify-center gap-3 pt-2 lg:justify-start">
              <a href="#preco" className="landing-btn landing-btn-primary">
                Começar agora
              </a>
              <EntrarNaEstetica className="landing-btn landing-btn-ghost">
                Já tenho cadastro
              </EntrarNaEstetica>
            </div>
          </Revelar>
          <Revelar className="overflow-hidden rounded-3xl border border-landing-line bg-black shadow-[0_30px_80px_-20px_rgba(37,99,235,0.45)]">
            {/* Mudo e em repeticao para tocar sozinho; os controles deixam
                ligar o som e voltar o video. */}
            <video
              className="block aspect-video w-full"
              src="/landing/astro-video.mp4"
              poster="/landing/astro-video-capa.webp"
              autoPlay
              muted
              loop
              playsInline
              controls
              preload="metadata"
            >
              Seu navegador não reproduz vídeos.
            </video>
          </Revelar>
        </div>
      </div>
    </section>
  );
}
