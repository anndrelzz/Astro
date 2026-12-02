import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { beforeEach, describe, expect, test, vi } from "vitest";
import { ModalRota, opacidadeDoFundo } from "@/front/componentes/modal-rota";

// Pop-up das rotas interceptadas (cadastro de veiculo). O fundo escurecido e
// desfocado chegou a ficar transparente com o pop-up aberto.

const voltar = vi.fn();
vi.mock("next/navigation", () => ({ useRouter: () => ({ back: voltar }) }));

beforeEach(() => voltar.mockClear());

function fundo() {
  return screen.getByRole("dialog", { name: "Cadastrar veículo" }).firstElementChild as HTMLElement;
}

describe("opacidadeDoFundo", () => {
  test.each([
    ["100%", 0],
    ["50%", 0.5],
    ["0%", 1],
    [0, 1],
    [200, 0.5],
    [600, 0],
    [-40, 1],
  ])("gaveta em %s: fundo em %s", (y, esperado) => {
    expect(opacidadeDoFundo(y)).toBe(esperado);
  });
});

describe("ModalRota", () => {
  test("com o pop-up aberto, o fundo termina visivel", async () => {
    render(<ModalRota titulo="Cadastrar veículo">conteudo</ModalRota>);
    await waitFor(() => expect(fundo().style.opacity).toBe("1"), { timeout: 3000 });
  });

  test("clicar no fundo fecha o pop-up voltando no historico", async () => {
    render(<ModalRota titulo="Cadastrar veículo">conteudo</ModalRota>);
    fireEvent.click(fundo());
    await waitFor(() => expect(voltar).toHaveBeenCalledTimes(1), { timeout: 3000 });
  });
});
