import DrizzleConnection from "../db/connection";

export default class PagamentosRepository {
    private static db = DrizzleConnection.getInstance().getConnection()

    private constructor() {}
}