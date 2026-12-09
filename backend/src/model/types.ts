import type { InferInsertModel, InferSelectModel, Table } from "drizzle-orm";
import { adminTable, carrinhosTable, favoritosTable, livrosTable, pagamentoLivrosTable, pagamentosTable, usuariosTable } from "../db/schemas";
import type { DatabaseError } from "pg";

/**Significa InferInsertModel, usado para formar o tipo de todos os dados necessários para
 * inserir uma nova linha em uma tabela. */
type IIM<T extends Table> = InferInsertModel<T>

/**Significa InferSelectModel, usado para formar o tipo de todos os dados que existem em
 * uma linha de uma tabela. */
type ISM<T extends Table> = InferSelectModel<T>

export type NewAdmin = IIM<typeof adminTable>
export type Admin = ISM<typeof adminTable>

export type NewUsuario = IIM<typeof usuariosTable>
export type Usuario = ISM<typeof usuariosTable>

export type NewLivro = IIM<typeof livrosTable>
export type Livro = ISM<typeof livrosTable>

export type NewPagamento = IIM<typeof pagamentosTable>
export type Pagamento = ISM<typeof pagamentosTable>

export type NewFavorito = IIM<typeof favoritosTable>
export type Favorito = ISM<typeof favoritosTable>

export type NewItemCarrinho = IIM<typeof carrinhosTable>
export type ItemCarrinho = ISM<typeof carrinhosTable>

export type NewPagamentoItem = IIM<typeof pagamentoLivrosTable>
export type PagamentoItem = ISM<typeof pagamentoLivrosTable>

/**type alias para DatabaseError porque DatabaseError de pg tem mais do que diz ter */
export type DBError = DatabaseError & { cause: { code: string } }