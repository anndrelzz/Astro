"use client";

import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { EntrarNaEstetica } from "@/front/landing/entrar-na-estetica";

// Topo da landing: o video de apresentacao (45 s) ocupa a tela inteira, com o
// menu por cima e, no pe, a faixa azul com as palavras do que o Astro faz. A
// frase e os botoes ficam na secao seguinte (Frase, em landing.tsx).
//
// O video toca sozinho, sem som e em repeticao: navegador so deixa video
// tocar sozinho se estiver mudo. O botao no canto liga e desliga o som. Quem
// pede menos movimento ve a capa parada e da o play pelo mesmo botao.
//
// No celular em pe, um video largo cortado para cobrir a tela perderia as
// laterais (onde ficam os textos do video). Ali ele aparece inteiro, na
// proporcao dele, logo abaixo do menu; a partir do tablet cobre a tela.
//
// O menu e fixo no topo da tela: acompanha a rolagem. Depois de rolar um
// pouco, ganha fundo mais escuro e sombra, para nao se perder sobre o
// conteudo que passa por baixo.

const LINKS = [
  { href: "#comparativo", rotulo: "Comparativo" },
  { href: "#por-dentro", rotulo: "Por dentro" },
  { href: "#recursos", rotulo: "Recursos" },
  { href: "#preco", rotulo: "Preço" },
  { href: "#duvidas", rotulo: "Dúvidas" },
];

export function Heroi() {
  const video = useRef<HTMLVideoElement>(null);
  const movimentoReduzido = useReducedMotion();
  const [mudo, setMudo] = useState(true);

  const { scrollY } = useScroll();
  const [rolou, setRolou] = useState(false);
  useMotionValueEvent(scrollY, "change", (y) => setRolou(y > 24));

  function alternarSom() {
    const v = video.current;
    if (!v) return;
    v.muted = !v.muted;
    setMudo(v.muted);
    if (v.paused) void v.play();
  }

  return (
    <section
      id="topo"
      aria-label="Vídeo de apresentação do Astro"
      className="relative flex flex-col overflow-hidden bg-black pt-20 md:min-h-svh md:pt-0"
    >
      <div className="relative aspect-video w-full md:absolute md:inset-0 md:aspect-auto">
        <video
          ref={video}
          className="absolute inset-0 h-full w-full object-cover"
          src="/landing/astro-video.mp4"
          poster="/landing/astro-video-capa.webp"
          autoPlay={!movimentoReduzido}
          muted
          loop
          playsInline
          preload="auto"
        >
          Seu navegador não reproduz vídeos.
        </video>
        {/* Veu: escurece o alto (menu legivel) e funde o pe com a faixa azul. */}
        <div
          aria-hidden
          className="absolute inset-0 bg-[linear-gradient(180deg,rgba(9,9,11,0.55)_0%,rgba(9,9,11,0)_22%,rgba(9,9,11,0)_80%,rgba(9,9,11,0.7)_100%)]"
        />
        <button
          type="button"
          onClick={alternarSom}
          aria-label={mudo ? "Ativar o som do vídeo" : "Desativar o som do vídeo"}
          className="absolute right-3 bottom-3 z-20 flex md:right-8 md:bottom-[5.5rem] items-center gap-2 rounded-full border border-white/20 bg-black/55 p-2.5 text-sm font-semibold sm:px-4 sm:py-2 text-white backdrop-blur-md transition hover:bg-black/75"
        >
          {mudo ? (
            <VolumeX aria-hidden className="size-4" />
          ) : (
            <Volume2 aria-hidden className="size-4" />
          )}
          <span className="max-sm:hidden">{mudo ? "Ativar som" : "Som ligado"}</span>
        </button>
      </div>

      {/* fixed: fica no topo da tela enquanto a pagina rola. A margem de cima
          soma a area segura do celular (notch). */}
      <header className="fixed inset-x-0 top-0 z-50 pt-[max(1rem,env(safe-area-inset-top))]">
        <div className="landing-wrap">
          <div
            className={`flex items-center justify-between gap-4 rounded-full border py-2 pr-2 pl-5 backdrop-blur-md transition-[background-color,border-color,box-shadow] duration-300 ${
              rolou
                ? "border-landing-line-strong bg-[rgba(17,17,19,0.85)] shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)]"
                : "border-landing-line bg-[rgba(17,17,19,0.6)]"
            }`}
          >
            <Image
              src="/logo-astro-branco.png"
              alt="Astro"
              width={712}
              height={219}
              className="h-6.5 w-auto"
              priority
            />
            <nav
              aria-label="Seções"
              className="hidden gap-6 text-sm text-landing-muted md:flex"
            >
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="py-2 transition-colors hover:text-landing-ink"
                >
                  {l.rotulo}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <EntrarNaEstetica className="landing-btn landing-btn-ghost landing-btn-sm whitespace-nowrap">
                Entrar
              </EntrarNaEstetica>
              {/* No celular, "Comecar agora" nao cabe na barra ao lado do
                  "Entrar": fica so "Comecar" (o completo esta logo abaixo). */}
              <a
                href="#preco"
                className="landing-btn landing-btn-primary landing-btn-sm whitespace-nowrap"
              >
                <span className="sm:hidden">Começar</span>
                <span className="max-sm:hidden">Começar agora</span>
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Empurra a faixa para o pe da tela quando o video cobre a tela. */}
      <div className="hidden flex-1 md:block" />
      <FaixaDePalavras />
    </section>
  );
}

// Faixa azul no pe da abertura com o que o Astro faz, em cinco palavras,
// passando devagar (letreiro). A lista vem duas vezes seguidas: andar metade
// do caminho cai no mesmo desenho, e o letreiro emenda sem salto. Quem pede
// menos movimento ve a faixa parada.
const PALAVRAS = [
  "Agenda online",
  "Preço por porte",
  "PIX copia e cola",
  "Lembretes por e-mail e Telegram",
  "Sua marca",
  "Horário sem conflito",
];

function FaixaDePalavras() {
  return (
    <div className="relative z-10 overflow-hidden border-y border-white/15 bg-[linear-gradient(90deg,#1e3a8a,#2563eb_50%,#1e3a8a)] py-3.5">
      <ul
        aria-label="O que o Astro faz"
        className="flex w-max animate-[landing-letreiro_40s_linear_infinite] motion-reduce:animate-none"
      >
        {[...PALAVRAS, ...PALAVRAS].map((p, i) => (
          <li
            key={`${p}-${i}`}
            aria-hidden={i >= PALAVRAS.length}
            className="flex items-center gap-6 px-6 text-lg font-bold whitespace-nowrap text-white"
          >
            <span aria-hidden className="size-1.5 rounded-full bg-white/70" />
            {p}
          </li>
        ))}
      </ul>
    </div>
  );
}
