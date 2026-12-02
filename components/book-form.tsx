"use client"

import { useState } from "react"
import { Loader2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import type { LivroInput } from "@/lib/types"

type BookFormProps = {
  idPrefix: string
  initialValues?: LivroInput
  submitLabel: string
  pendingLabel?: string
  onSubmit: (values: LivroInput) => Promise<boolean>
  onCancel?: () => void
  resetOnSubmit?: boolean
}

export function BookForm({
  idPrefix,
  initialValues,
  submitLabel,
  pendingLabel = "Salvando...",
  onSubmit,
  onCancel,
  resetOnSubmit = false,
}: BookFormProps) {
  const [genero, setGenero] = useState(initialValues?.genero ?? "")
  const [paginas, setPaginas] = useState(
    initialValues ? String(initialValues.paginas) : "",
  )
  const [erro, setErro] = useState<string | null>(null)
  const [enviando, setEnviando] = useState(false)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const generoLimpo = genero.trim()
    const paginasNumero = Number(paginas)

    if (!generoLimpo) {
      setErro("Informe o gênero do livro.")
      return
    }
    if (!Number.isInteger(paginasNumero) || paginasNumero <= 0) {
      setErro("Informe um número de páginas inteiro e maior que zero.")
      return
    }

    setErro(null)
    setEnviando(true)
    const sucesso = await onSubmit({ genero: generoLimpo, paginas: paginasNumero })
    setEnviando(false)

    if (sucesso && resetOnSubmit) {
      setGenero("")
      setPaginas("")
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" noValidate>
      <div className="flex flex-col gap-2">
        <Label htmlFor={`${idPrefix}-genero`}>Gênero</Label>
        <Input
          id={`${idPrefix}-genero`}
          name="genero"
          placeholder="Ex.: Romance, Ficção científica"
          value={genero}
          onChange={(e) => setGenero(e.target.value)}
          maxLength={60}
          required
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor={`${idPrefix}-paginas`}>Páginas</Label>
        <Input
          id={`${idPrefix}-paginas`}
          name="paginas"
          type="number"
          inputMode="numeric"
          min={1}
          step={1}
          placeholder="Ex.: 320"
          value={paginas}
          onChange={(e) => setPaginas(e.target.value)}
          required
        />
      </div>

      {erro && (
        <p role="alert" className="text-sm text-destructive">
          {erro}
        </p>
      )}

      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        {onCancel && (
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            disabled={enviando}
          >
            Cancelar
          </Button>
        )}
        <Button type="submit" disabled={enviando}>
          {enviando && <Loader2 className="animate-spin" aria-hidden="true" />}
          {enviando ? pendingLabel : submitLabel}
        </Button>
      </div>
    </form>
  )
}
