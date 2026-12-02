"use client"

import { useState } from "react"
import useSWR from "swr"
import { toast } from "sonner"
import { AlertCircle, Loader2, RefreshCw } from "lucide-react"
import { BookForm } from "@/components/book-form"
import { BookTable } from "@/components/book-table"
import { DeleteBookDialog } from "@/components/delete-book-dialog"
import { EditBookDialog } from "@/components/edit-book-dialog"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  LIVROS_URL,
  atualizarLivro,
  criarLivro,
  excluirLivro,
  listarLivros,
} from "@/lib/livros-api"
import type { Livro, LivroInput } from "@/lib/types"

function mensagemDeErro(erro: unknown) {
  return erro instanceof Error ? erro.message : "Ocorreu um erro inesperado."
}

export function BookManager() {
  const {
    data: livros = [],
    error,
    isLoading,
    isValidating,
    mutate,
  } = useSWR<Livro[]>(LIVROS_URL, listarLivros, { revalidateOnFocus: false })

  const [livroEmEdicao, setLivroEmEdicao] = useState<Livro | null>(null)
  const [livroParaExcluir, setLivroParaExcluir] = useState<Livro | null>(null)

  async function cadastrar(values: LivroInput) {
    try {
      const novo = await criarLivro(values)
      await mutate()
      toast.success(`Livro #${novo.id} cadastrado com sucesso.`)
      return true
    } catch (erro) {
      toast.error("Falha ao cadastrar", { description: mensagemDeErro(erro) })
      return false
    }
  }

  async function atualizar(id: string, values: LivroInput) {
    try {
      await atualizarLivro(id, values)
      await mutate()
      toast.success(`Livro #${id} atualizado com sucesso.`)
      return true
    } catch (erro) {
      toast.error("Falha ao atualizar", { description: mensagemDeErro(erro) })
      return false
    }
  }

  async function excluir(id: string) {
    try {
      await excluirLivro(id)
      await mutate()
      toast.success(`Livro #${id} excluído com sucesso.`)
      return true
    } catch (erro) {
      toast.error("Falha ao excluir", { description: mensagemDeErro(erro) })
      return false
    }
  }

  const totalPaginas = livros.reduce((soma, l) => soma + l.paginas, 0)

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,360px)_1fr] lg:items-start">
      <Card>
        <CardHeader>
          <CardTitle>Novo livro</CardTitle>
          <CardDescription>Preencha os campos para cadastrar.</CardDescription>
        </CardHeader>
        <CardContent>
          <BookForm
            idPrefix="cadastro"
            submitLabel="Cadastrar"
            pendingLabel="Cadastrando..."
            onSubmit={cadastrar}
            resetOnSubmit
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="flex flex-row items-start justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <CardTitle>Livros cadastrados</CardTitle>
            <CardDescription>
              {isLoading
                ? "Carregando registros..."
                : `${livros.length} ${livros.length === 1 ? "registro" : "registros"} · ${totalPaginas.toLocaleString("pt-BR")} páginas no total`}
            </CardDescription>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={() => mutate()}
            disabled={isValidating}
            aria-label="Recarregar lista"
          >
            <RefreshCw
              className={isValidating ? "animate-spin" : undefined}
              aria-hidden="true"
            />
          </Button>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex items-center justify-center gap-2 rounded-lg border border-dashed px-4 py-12 text-sm text-muted-foreground">
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Buscando livros na API...
            </div>
          ) : error ? (
            <div
              role="alert"
              className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-destructive/40 px-4 py-12 text-center"
            >
              <AlertCircle className="size-8 text-destructive" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <p className="font-medium">Não foi possível carregar os livros</p>
                <p className="text-sm text-muted-foreground">
                  {mensagemDeErro(error)}
                </p>
              </div>
              <Button variant="outline" onClick={() => mutate()}>
                Tentar novamente
              </Button>
            </div>
          ) : (
            <BookTable
              livros={livros}
              onEdit={setLivroEmEdicao}
              onDelete={setLivroParaExcluir}
            />
          )}
        </CardContent>
      </Card>

      <EditBookDialog
        livro={livroEmEdicao}
        onClose={() => setLivroEmEdicao(null)}
        onSave={atualizar}
      />
      <DeleteBookDialog
        livro={livroParaExcluir}
        onClose={() => setLivroParaExcluir(null)}
        onConfirm={excluir}
      />
    </div>
  )
}
