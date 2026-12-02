"use client"

import { useState } from "react"
import { Loader2 } from "lucide-react"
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
  onConfirm: (id: string) => Promise<boolean>
}

export function DeleteBookDialog({
  livro,
  onClose,
  onConfirm,
}: DeleteBookDialogProps) {
  const [excluindo, setExcluindo] = useState(false)

  async function confirmar(event: React.MouseEvent<HTMLButtonElement>) {
    event.preventDefault()
    if (!livro) return
    setExcluindo(true)
    const sucesso = await onConfirm(livro.id)
    setExcluindo(false)
    if (sucesso) onClose()
  }

  return (
    <AlertDialog
      open={livro !== null}
      onOpenChange={(open) => !open && !excluindo && onClose()}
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
          <AlertDialogCancel disabled={excluindo}>Cancelar</AlertDialogCancel>
          <AlertDialogAction
            variant="destructive"
            onClick={confirmar}
            disabled={excluindo}
          >
            {excluindo && <Loader2 className="animate-spin" aria-hidden="true" />}
            {excluindo ? "Excluindo..." : "Excluir"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
