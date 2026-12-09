import DrizzleConnection from "../db/connection"
import { adminTable } from "../db/schemas"
import DatabaseRuntimeError from "../errors/DatabaseRuntimeError"
import type { Admin, DBError, NewAdmin } from "../model/types"
import { eq } from "drizzle-orm"

export default class AdminRepository {
    private static db = DrizzleConnection.getInstance().getConnection()

    private constructor() { }

    public static async insert(admin: NewAdmin) {
        try {
            await this.db.insert(adminTable)
                .values(admin)
        } catch (e: unknown) {
            //"e" não pode ter outro tipo a não ser unknown,
            //então eu crio err para ser tratado como esse erro
            const err = e as DBError
            if (err.cause.code === "23505") // codigo de erro quando um dado viola a constraint unique
                throw new DatabaseRuntimeError("Admin com esse email já existe", 409, e)
            throw new DatabaseRuntimeError("Não foi possível inserir novo admin", 500, e)
        }
    }

    public static async selectByEmail(email: string) {
        try {
            return await this.db.select()
                .from(adminTable)
                .where(eq(adminTable.email, email))
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível selecionar um admin.", 500, e)
        }
    }

    public static async selectById(id: number) {
        try {
            return await this.db.select()
                .from(adminTable)
                .where(eq(adminTable.id, id))
                //SELECT * FROM admin WHERE id
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível selecionar um admin.", 500, e)
        }
    }

    public static async update(admin: Pick<Admin, "nome" | "id">) {
        try {
            await this.db.update(adminTable)
                .set({ nome: admin.nome })
                .where(eq(adminTable.id, admin.id))
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível atualizar um admin.", 500, e)
        }
    }

    public static async delete(id: number) {
        try {
            await this.db.delete(adminTable)
                .where(eq(adminTable.id, id))
        } catch (e: unknown) {
            throw new DatabaseRuntimeError("Não foi possível deletar um admin.", 500, e)
        }
    }
}