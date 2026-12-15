import { bigserial, char, date, integer, pgTable, real, serial, timestamp, varchar } from "drizzle-orm/pg-core"

export const livrosTable = pgTable("livros", {
    isbn: char({ length: 13 }).primaryKey(),
    genero: varchar().notNull(),
    autores: varchar().notNull(),
    titulo: varchar().notNull(),
    qntd_paginas: integer().notNull(),
    edicao: integer(),
    data_lancamento: date().notNull(),
    colecao: varchar(),
    classificacao: integer().notNull(),
    nacionalidade: varchar(),
    preco: real().notNull(),
    fisico: varchar().notNull(),
    estoque: integer().notNull().default(0),
    total_vendido: integer().notNull().default(0)
})

export const usuariosTable = pgTable("usuarios", {
    id: serial().primaryKey(),
    email: varchar().notNull().unique(),
    senha: char({ length: 60 }).notNull(),
    nome: varchar().notNull(),
    total_carrinho: real().notNull().default(0)
})

export const adminTable = pgTable("admin", {
    id: serial().primaryKey(),
    email: varchar().notNull().unique(),
    senha: char({ length: 60 }).notNull(),
    nome: varchar().notNull()
})

export const favoritosTable = pgTable("favoritos", {
    id: bigserial({ mode: "bigint" }).primaryKey(),
    livro_isbn: char({ length: 13 }).notNull().references(() => livrosTable.isbn),
    usuario_id: integer().notNull().references(() => usuariosTable.id)
})

export const carrinhosTable = pgTable("carrinho", {
    id: serial().primaryKey(),
    usuario_id: integer().notNull().references(() => usuariosTable.id),
    livro_isbn: char({ length: 13 }).notNull().references(() => livrosTable.isbn),
    quantidade: integer().notNull().default(1)
})

export const pagamentosTable = pgTable("pagamentos", {
    id: serial().primaryKey(),
    usuario_id: integer().notNull().references(() => usuariosTable.id),
    status_aprovacao: varchar().notNull(),
    valor_total: real().notNull(),
    data_emissao: timestamp().notNull().defaultNow()
})

export const pagamentoLivrosTable = pgTable("pagamento_livros", {
    id: bigserial({ mode: "bigint" }).primaryKey(),
    pagamento_id: integer().notNull().references(() => pagamentosTable.id),
    livro_isbn: char({ length: 13 }).notNull().references(() => livrosTable.isbn)
})

/*
quando terminar rodar no terminal

bunx drizzle-kit push
bunx drizzle-kit migrate
bunx drizzle-kit generate
*/