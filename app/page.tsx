import { Library } from "lucide-react"
import { BookManager } from "@/components/book-manager"

export default function Home() {
  return (
    <div className="min-h-svh bg-muted/40">
      <header className="border-b bg-background">
        <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-4 sm:px-6">
          <div className="flex size-9 items-center justify-center rounded-md bg-primary text-primary-foreground">
            <Library className="size-5" aria-hidden="true" />
          </div>
          <div>
            <h1 className="text-lg font-semibold leading-tight">
              Cadastro de Livros
            </h1>
            <p className="text-sm text-muted-foreground">
              Cadastre, edite e gerencie seu acervo
            </p>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
        <BookManager />
      </main>
    </div>
  )
}
