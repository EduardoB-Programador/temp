import DrizzleConnection from "../db/connection";

export default class UsuarioRepository {
    private static db = DrizzleConnection.getInstance().getConnection()

    private constructor() {}
}