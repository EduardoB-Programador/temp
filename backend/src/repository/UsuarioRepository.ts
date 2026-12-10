import { and, eq } from "drizzle-orm";
import DrizzleConnection from "../db/connection";
import { carrinhosTable, favoritosTable, livrosTable, usuariosTable } from '../db/schemas';
import DatabaseRuntimeError from "../errors/DatabaseRuntimeError";
import type { DBError, Favorito, ItemCarrinho, NewFavorito, NewItemCarrinho, NewUsuario, Usuario } from "../model/types";

export default class UsuarioRepository {
    private static db = DrizzleConnection.getInstance().getConnection()

    private constructor() { }

    public static async insert(usuario: NewUsuario) {
        try {
            await this.db.insert(usuariosTable)
                .values(usuario)
        } catch (e: unknown) {
            const err = e as DBError
            if (err.cause.code === "23505")
                throw new DatabaseRuntimeError("Não foi possível criar um usuário, usuário com este email já existe.", 409, e)
            throw new DatabaseRuntimeError("Não foi possível criar o usuário.", 500, e)
        }
    }

    public static async selectByEmail(email: string) {
        try {
            return await this.db.select()
                .from(usuariosTable)
                .where(eq(usuariosTable.email, email))
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível selecionar um usuário.", 500, e)
        }
    }

    public static async selectAll(offset: number, limit: number) {
        try {
            return await this.db.select()
                .from(usuariosTable)
                .orderBy(usuariosTable.id)
                .offset(offset)
                .limit(limit)
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível selecionar um usuário.", 500, e)
        }
    }

    public static async selectById(id: number) {
        try {
            return await this.db.select()
                .from(usuariosTable)
                .where(eq(usuariosTable.id, id))
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível selecionar um usuário.", 500, e)
        }
    }

    public static async update(usuario: Pick<Usuario, "id" | "nome">) {
        try {
            await this.db.update(usuariosTable)
                .set({
                    nome: usuario.nome
                })
                .where(eq(usuariosTable.id, usuario.id))
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível atualizar um usuário.", 500, e)
        }
    }

    public static async delete(id: number) {
        try {
            await this.db.delete(usuariosTable)
                .where(eq(usuariosTable.id, id))
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível deletar um usuário.", 500, e)
        }
    }

    public static async insertFavorito(favorito: NewFavorito) {
        try {
            await this.db.insert(favoritosTable)
                .values(favorito)
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível inserir um item favorito.", 500, e)
        }
    }

    public static async selectAllFavoritos(usuario_id: number, offset: number, limit: number) {
        try {
            return await this.db.select()
                .from(favoritosTable)
                .where(eq(favoritosTable.usuario_id, usuario_id))
                .innerJoin(
                    livrosTable,
                    eq(livrosTable.isbn, favoritosTable.livro_isbn)
                )
                .orderBy(favoritosTable.id)
                .offset(offset)
                .limit(limit)
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível selecionar nenhum item favorito.", 500, e)
        }
    }

    public static async selectFavoritoByISBN(favorito: Omit<Favorito, "id">) {
        try {
            return await this.db.select()
                .from(favoritosTable)
                .innerJoin(
                    livrosTable,
                    eq(livrosTable.isbn, favoritosTable.livro_isbn)
                )
                .where(
                    and(
                        eq(favoritosTable.livro_isbn, favorito.livro_isbn),
                        eq(favoritosTable.usuario_id, favorito.usuario_id)
                    )
                )
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível selecionar item favorito.", 500, e)
        }
    }

    public static async deleteFavorito(favorito: Favorito) {
        try {
            await this.db.delete(favoritosTable)
                .where(eq(favoritosTable, favorito))
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível deletar item favorito.", 500, e)
        }
    }

    public static async insertItemCarrinho(itemCarrinho: NewItemCarrinho) {
        try {
            await this.db.insert(carrinhosTable)
                .values(itemCarrinho)
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível adicionar o item ao carrinho.", 500, e)
        }
    }

    public static async selectAllItensCarrinho(usuario_id: number) {
        try {
            return this.db.select()
                .from(carrinhosTable)
                .where(eq(carrinhosTable.usuario_id, usuario_id))
                .innerJoin(livrosTable,
                    eq(livrosTable.isbn, carrinhosTable.livro_isbn)
                )
                .orderBy(carrinhosTable.id)
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível adicionar o item ao carrinho.", 500, e)
        }
    }

    public static async selectItemCarrinho(itemCarrinho: Omit<ItemCarrinho, "quantidade">) {
        try {
            return await this.db.select()
                .from(carrinhosTable)
                .where(
                    and(
                        eq(carrinhosTable.id, itemCarrinho.id),
                        eq(carrinhosTable.livro_isbn, itemCarrinho.livro_isbn),
                        eq(carrinhosTable.usuario_id, itemCarrinho.usuario_id)
                    )
                )
                .innerJoin(livrosTable, eq(livrosTable.isbn, carrinhosTable.livro_isbn))
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível selecionar o item no carrinho.", 500, e)
        }
    }

    public static async updateItemCarrinho(itemCarrinho: ItemCarrinho) {
        try {
            await this.db.update(carrinhosTable)
                .set({
                    quantidade: itemCarrinho.quantidade
                })
                .where(
                    and(
                        eq(carrinhosTable.id, itemCarrinho.id),
                        eq(carrinhosTable.livro_isbn, itemCarrinho.livro_isbn),
                        eq(carrinhosTable.usuario_id, itemCarrinho.usuario_id)
                    )
                )
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível atualizar o item do carrinho.", 500, e)
        }
    }

    public static async deleteItemCarrinho(itemCarrinho: Omit<ItemCarrinho, "quantidade">) {
        try {
            await this.db.delete(carrinhosTable)
                .where(
                    and(
                        eq(carrinhosTable.id, itemCarrinho.id),
                        eq(carrinhosTable.usuario_id, itemCarrinho.usuario_id),
                        eq(carrinhosTable.livro_isbn, itemCarrinho.livro_isbn)
                    )
                )
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível deletar o item do carrinho.", 500, e)
        }
    }
}