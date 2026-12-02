"use client"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import type { Livro } from "@/lib/types"

type DeleteBookDialogProps = {
  livro: Livro | null
  onClose: () => void
  onConfirm: (id: number) => void
}

export function DeleteBookDialog({
  livro,
  onClose,
  onConfirm,
}: DeleteBookDialogProps) {
  return (
    <AlertDialog
      open={livro !== null}
      onOpenChange={(open) => !open && onClose()}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Excluir livro?</AlertDialogTitle>
          <AlertDialogDescription>
            {livro
              ? `O registro #${livro.id} (${livro.genero}, ${livro.paginas} páginas) será removido. Esta ação não pode ser desfeita.`
              : ""}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancelar</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={() => {
              if (livro) onConfirm(livro.id)
              onClose()
            }}
          >
            Excluir
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
