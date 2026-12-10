import { eq, sql } from "drizzle-orm";
import DrizzleConnection from "../db/connection";
import { livrosTable } from "../db/schemas";
import DatabaseRuntimeError from "../errors/DatabaseRuntimeError";
import type { DBError, Livro, NewLivro } from "../model/types";

export default class LivrosRepository {
    private static db = DrizzleConnection.getInstance().getConnection()

    private constructor() { }

    public static async insert(livro: NewLivro) {
        try {
            await this.db.insert(livrosTable)
                .values(livro)
        } catch (e: unknown) {
            //"e" não pode ter outro tipo a não ser unknown,
            //então eu crio err para ser tratado como esse erro
            const err = e as DBError
            if (err.cause.code === "23505") // codigo de erro quando um dado viola a constraint unique
                throw new DatabaseRuntimeError("Admin com esse email já existe", 409, e)
            throw new DatabaseRuntimeError("Não foi possível inserir novo admin", 500, e)
        }
    }

    public static async selectAll(offset: number, limit: number) {
        try {
            return await this.db.select()
                .from(livrosTable)
                .orderBy(livrosTable.isbn)
                .offset(offset)
                .limit(limit)
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível selecionar nenhum livro.", 500, e)
        }
    }

    public static async selectAllOrderedBy(order: string) {
        try {
            return await this.db.execute(sql`SELECT * FROM livros ORDER BY ${order};`)
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível selecionar nenhum livro.", 500, e)
        }
    }

    public static async selectByParam(parametro: string, valor: string) {
        try {
            //Possívelmente um vulnerabilidade de SQL injection
            return await this.db.execute(sql`SELECT * FROM livros WHERE ${parametro} LIKE '%${valor}%' ORDER BY ${parametro};`)
            //LIKE '%cabo%'
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível selecionar nenhum livro.", 500, e)
        }
    }

    public static async selectByParamOrdered(parametro: string, valor: string, order: string) {
        try {
            return await this.db.execute(sql`SELECT * FROM livros WHERE ${parametro} LIKE '%${valor}%' ORDER BY ${order}`)
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível selecionar nenhum livro.", 500, e)
        }
    }

    public static async update(livro: Livro) {
        try {
            await this.db.update(livrosTable)
                .set({
                    classificacao: livro.classificacao,
                    autores: livro.autores,
                    colecao: livro.colecao,
                    data_lancamento: livro.data_lancamento,
                    edicao: livro.edicao,
                    estoque: livro.estoque,
                    fisico: livro.fisico,
                    genero: livro.genero,
                    nacionalidade: livro.nacionalidade,
                    preco: livro.preco,
                    qntd_paginas: livro.qntd_paginas,
                    titulo: livro.titulo,
                    total_vendido: livro.total_vendido
                })
                .where(eq(livrosTable.isbn, livro.isbn))
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível atualizar um livro.", 500, e)
        }
    }

    public static async updateOnVenda(livro: Pick<Livro, "total_vendido" | "estoque" | "isbn">) {
        try {
            await this.db.update(livrosTable)
                .set({
                    estoque: livro.estoque,
                    total_vendido: livro.total_vendido
                })
                .where(eq(livrosTable.isbn, livro.isbn))
                //SELECT * FROM livros WHERE nome LIKE '%Senhor'
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível atualizar um livro.", 500, e)
        }
    }

    public static async delete(isbn: string) {
        try {
            await this.db.delete(livrosTable)
                .where(eq(livrosTable.isbn, isbn))
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível atualizar um livro.", 500, e)
        }
    }
}