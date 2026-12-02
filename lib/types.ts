export type Livro = {
  id: string
  genero: string
  paginas: number
}

export type LivroInput = Omit<Livro, "id">
