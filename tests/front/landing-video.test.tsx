import { act, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, test, vi } from "vitest";
import { Frase } from "@/app/_landing/frase";
import { Heroi } from "@/app/_landing/heroi";

// Topo da landing (video de apresentacao em tela cheia) e a secao logo abaixo
// (frase principal, botoes e o video de novo, com controles).
//
// O jsdom nao toca video: play() e trocado por uma promessa resolvida, e
// "paused" fica verdadeiro, como num video que ainda nao comecou.

// A Frase surge ao rolar (Revelar, framer-motion), que usa o
// IntersectionObserver do navegador. O jsdom nao tem: um falso que nao faz
// nada basta, o conteudo ja esta na tela antes de surgir.
class ObservadorFalso {
  observe() {}
  unobserve() {}
  disconnect() {}
  takeRecords() {
    return [];
  }
}

beforeEach(() => {
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
  vi.stubGlobal("IntersectionObserver", ObservadorFalso);
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function videoDoTopo() {
  const topo = screen.getByRole("region", { name: "Vídeo de apresentação do Astro" });
  const video = topo.querySelector("video");
  if (!video) throw new Error("o topo nao tem video");
  return video;
}

describe("Heroi (topo com o video)", () => {
  test("o video comeca mudo, em repeticao, com a capa do logo", () => {
    render(<Heroi />);
    const video = videoDoTopo();
    expect(video.muted).toBe(true);
    expect(video.loop).toBe(true);
    expect(video).toHaveAttribute("src", "/landing/astro-video.mp4");
    expect(video).toHaveAttribute("poster", "/landing/astro-video-capa.webp");
    expect(screen.getByRole("button", { name: "Ativar o som do vídeo" })).toBeInTheDocument();
  });

  test("o botao liga o som, da o play e depois desliga de novo", async () => {
    render(<Heroi />);
    const video = videoDoTopo();

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Ativar o som do vídeo" }));
    });
    expect(video.muted).toBe(false);
    expect(HTMLMediaElement.prototype.play).toHaveBeenCalled();
    expect(screen.getByRole("button", { name: "Desativar o som do vídeo" })).toHaveTextContent(
      "Som ligado",
    );

    await act(async () => {
      fireEvent.click(screen.getByRole("button", { name: "Desativar o som do vídeo" }));
    });
    expect(video.muted).toBe(true);
    expect(screen.getByRole("button", { name: "Ativar o som do vídeo" })).toHaveTextContent(
      "Ativar som",
    );
  });

  test("o menu continua por cima, com os links das secoes e os dois botoes", () => {
    render(<Heroi />);
    const menu = screen.getByRole("navigation", { name: "Seções" });
    expect(menu).toHaveTextContent("Comparativo");
    expect(menu).toHaveTextContent("Preço");
    expect(screen.getByRole("button", { name: "Entrar" })).toBeInTheDocument();
    expect(screen.getByRole("list", { name: "O que o Astro faz" })).toBeInTheDocument();
  });
});

describe("Frase (secao abaixo do video)", () => {
  test("mostra o titulo principal da pagina e os dois botoes", () => {
    render(<Frase />);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(
      "A agenda da sua estética no ar, com o cliente marcando sozinho.",
    );
    expect(screen.getByRole("link", { name: "Começar agora" })).toHaveAttribute("href", "#preco");
    expect(screen.getByRole("button", { name: "Já tenho cadastro" })).toBeInTheDocument();
  });

  test("tem o video de novo, mudo e com controles para ligar o som", () => {
    const { container } = render(<Frase />);
    const video = container.querySelector("video");
    expect(video).not.toBeNull();
    expect(video?.muted).toBe(true);
    expect(video?.controls).toBe(true);
    expect(video).toHaveAttribute("src", "/landing/astro-video.mp4");
  });
});
