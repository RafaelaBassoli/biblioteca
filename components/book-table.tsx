"use client"

import { BookOpen, Pencil, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Livro } from "@/lib/types"

type BookTableProps = {
  livros: Livro[]
  onEdit: (livro: Livro) => void
  onDelete: (livro: Livro) => void
}

export function BookTable({ livros, onEdit, onDelete }: BookTableProps) {
  if (livros.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-2 rounded-lg border border-dashed px-4 py-12 text-center">
        <BookOpen className="size-8 text-muted-foreground" aria-hidden="true" />
        <p className="font-medium">Nenhum livro cadastrado</p>
        <p className="text-sm text-muted-foreground">
          Use o formulário para adicionar o primeiro registro.
        </p>
      </div>
    )
  }

  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-16">ID</TableHead>
            <TableHead>Gênero</TableHead>
            <TableHead className="text-right">Páginas</TableHead>
            <TableHead className="w-28 text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {livros.map((livro) => (
            <TableRow key={livro.id}>
              <TableCell className="font-mono text-muted-foreground">
                {livro.id}
              </TableCell>
              <TableCell className="font-medium">{livro.genero}</TableCell>
              <TableCell className="text-right tabular-nums">
                {livro.paginas}
              </TableCell>
              <TableCell>
                <div className="flex justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(livro)}
                    aria-label={`Editar livro ${livro.id}`}
                  >
                    <Pencil aria-hidden="true" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(livro)}
                    aria-label={`Excluir livro ${livro.id}`}
                    className="text-destructive hover:text-destructive"
                  >
                    <Trash2 aria-hidden="true" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
