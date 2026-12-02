export type Livro = {
  id: number
  genero: string
  paginas: number
}

export type LivroInput = Omit<Livro, "id">
