import type { Livro, LivroInput } from "@/lib/types"

export const LIVROS_URL = "https://6b0f63d2c997849d0c50ae65.mockapi.io/Livros"

type LivroApi = {
  id: string
  Genero: string
  Pagina: number | string
}

function deApi(registro: LivroApi): Livro {
  return {
    id: String(registro.id),
    genero: registro.Genero ?? "",
    paginas: Number(registro.Pagina) || 0,
  }
}

function paraApi(values: LivroInput) {
  return { Genero: values.genero, Pagina: values.paginas }
}

async function requisitar<T>(url: string, init?: RequestInit): Promise<T> {
  let resposta: Response
  try {
    resposta = await fetch(url, {
      ...init,
      headers: { "Content-Type": "application/json", ...init?.headers },
    })
  } catch {
    throw new Error("Não foi possível conectar à API. Verifique sua conexão.")
  }

  if (!resposta.ok) {
    if (resposta.status === 404) {
      throw new Error("Registro não encontrado na API.")
    }
    throw new Error(`A API respondeu com erro (${resposta.status}).`)
  }

  return (await resposta.json()) as T
}

export async function listarLivros(): Promise<Livro[]> {
  const dados = await requisitar<LivroApi[]>(LIVROS_URL, { method: "GET" })
  return dados
    .map(deApi)
    .sort((a, b) => Number(a.id) - Number(b.id))
}

export async function criarLivro(values: LivroInput): Promise<Livro> {
  const dados = await requisitar<LivroApi>(LIVROS_URL, {
    method: "POST",
    body: JSON.stringify(paraApi(values)),
  })
  return deApi(dados)
}

export async function atualizarLivro(
  id: string,
  values: LivroInput,
): Promise<Livro> {
  const dados = await requisitar<LivroApi>(
    `${LIVROS_URL}/${encodeURIComponent(id)}`,
    { method: "PUT", body: JSON.stringify(paraApi(values)) },
  )
  return deApi(dados)
}

export async function excluirLivro(id: string): Promise<void> {
  await requisitar<LivroApi>(`${LIVROS_URL}/${encodeURIComponent(id)}`, {
    method: "DELETE",
  })
}
