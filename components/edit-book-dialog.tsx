"use client"

import { BookForm } from "@/components/book-form"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import type { Livro, LivroInput } from "@/lib/types"

type EditBookDialogProps = {
  livro: Livro | null
  onClose: () => void
  onSave: (id: string, values: LivroInput) => Promise<boolean>
}

export function EditBookDialog({ livro, onClose, onSave }: EditBookDialogProps) {
  return (
    <Dialog open={livro !== null} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Editar livro</DialogTitle>
          <DialogDescription>
            {livro ? `Altere os dados do registro #${livro.id}.` : ""}
          </DialogDescription>
        </DialogHeader>
        {livro && (
          <BookForm
            key={livro.id}
            idPrefix="editar"
            initialValues={{ genero: livro.genero, paginas: livro.paginas }}
            submitLabel="Salvar alterações"
            onCancel={onClose}
            onSubmit={async (values) => {
              const sucesso = await onSave(livro.id, values)
              if (sucesso) onClose()
              return sucesso
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  )
}
