"use client"

import { useState } from "react"
import { BookForm } from "@/components/book-form"
import { BookTable } from "@/components/book-table"
import { DeleteBookDialog } from "@/components/delete-book-dialog"
import { EditBookDialog } from "@/components/edit-book-dialog"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import type { Livro, LivroInput } from "@/lib/types"

const livrosIniciais: Livro[] = [
  { id: 1, genero: "Romance", paginas: 320 },
  { id: 2, genero: "Ficção científica", paginas: 412 },
  { id: 3, genero: "Biografia", paginas: 256 },
]

export function BookManager() {
  const [livros, setLivros] = useState<Livro[]>(livrosIniciais)
  const [livroEmEdicao, setLivroEmEdicao] = useState<Livro | null>(null)
  const [livroParaExcluir, setLivroParaExcluir] = useState<Livro | null>(null)

  function cadastrar(values: LivroInput) {
    setLivros((atual) => {
      const proximoId = atual.reduce((max, l) => Math.max(max, l.id), 0) + 1
      return [...atual, { id: proximoId, ...values }]
    })
  }

  function atualizar(id: number, values: LivroInput) {
    setLivros((atual) =>
      atual.map((livro) => (livro.id === id ? { ...livro, ...values } : livro)),
    )
  }

  function excluir(id: number) {
    setLivros((atual) => atual.filter((livro) => livro.id !== id))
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
            onSubmit={cadastrar}
            resetOnSubmit
          />
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Livros cadastrados</CardTitle>
          <CardDescription>
            {livros.length} {livros.length === 1 ? "registro" : "registros"}
            {" · "}
            {totalPaginas.toLocaleString("pt-BR")} páginas no total
          </CardDescription>
        </CardHeader>
        <CardContent>
          <BookTable
            livros={livros}
            onEdit={setLivroEmEdicao}
            onDelete={setLivroParaExcluir}
          />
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
