import { and, eq } from "drizzle-orm";
import DrizzleConnection from "../db/connection";
import { pagamentoLivrosTable, pagamentosTable } from "../db/schemas";
import DatabaseRuntimeError from "../errors/DatabaseRuntimeError";
import type { NewPagamento, NewPagamentoItem, Pagamento, PagamentoItem } from "../model/types";

export default class PagamentosRepository {
    private static db = DrizzleConnection.getInstance().getConnection()

    private constructor() { }

    public static async insertPagamento(pagamento: NewPagamento, itens: NewPagamentoItem[]) {
        try {
            await this.db.insert(pagamentosTable)
                .values(pagamento)
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível inserir pagamento.", 500, e)
        }
    }

    public static async insertItensPagamento(itens: NewPagamentoItem[]) {
        try {
            for (const item of itens) {
                await this.db.insert(pagamentoLivrosTable)
                    .values(item)
            }
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível inserir itens de pagamento.", 500, e)
        }
    }

    public static async selectAllPagamentos(usuario_id: number) {
        try {
            return await this.db.select()
                .from(pagamentosTable)
                .innerJoin(pagamentoLivrosTable, eq(pagamentosTable.id, pagamentoLivrosTable.pagamento_id))
                .where(eq(pagamentosTable.usuario_id, usuario_id))
                .orderBy(pagamentosTable.id)
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível selecionar pagamentos.", 500, e)
        }
    }

    public static async selectPagamentoById(pagamento: Pick<Pagamento, "id" | "usuario_id">) {
        try {
            return await this.db.select()
                .from(pagamentosTable)
                .innerJoin(pagamentoLivrosTable, eq(pagamentosTable.id, pagamentoLivrosTable.pagamento_id))
                .where(
                    and(
                        eq(pagamentosTable.id, pagamento.id),
                        eq(pagamentosTable.usuario_id, pagamento.usuario_id)
                    )
                )
                //SELECT * FROM pagamentos WHERE pagamentos.id = 9 AND pagamentos.usuario_id = 3;
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível acessar pagamento.", 500, e)
        }
    }

    public static async updatePagamento(pagamento: Pagamento) {
        try {
            await this.db.update(pagamentosTable)
                .set({
                    data_emissao: pagamento.data_emissao,
                    status_aprovacao: pagamento.status_aprovacao,
                    valor_total: pagamento.valor_total
                })
                .where(
                    and(
                        eq(pagamentosTable.id, pagamento.id),
                        eq(pagamentosTable.usuario_id, pagamento.usuario_id)
                    )
                )
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível atualizar pagamento.", 500, e)
        }
    }

    public static async deletePagamento(pagamento: Pick<Pagamento, "id" | "usuario_id">) {
        try {
            await this.db.delete(pagamentosTable)
                .where(
                    and(
                        eq(pagamentosTable.id, pagamento.id),
                        eq(pagamentosTable.usuario_id, pagamento.usuario_id)
                    )
                )
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível deletar pagamento.", 500, e)
        }
    }

    public static async deleteItensPagamento(itens: PagamentoItem[]) {
        try {
            for (const item of itens) {
                await this.db.delete(pagamentoLivrosTable)
                .where(
                    and(
                        eq(pagamentoLivrosTable.id, item.id),
                        eq(pagamentoLivrosTable.pagamento_id, item.pagamento_id),
                        eq(pagamentoLivrosTable.livro_isbn, item.livro_isbn)
                    )
                )
            }
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível deletar item pago.", 500, e)
        }
    }
}