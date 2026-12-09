import { test } from "bun:test"
import AdminRepository from "../../src/repository/AdminRepository"
import type DatabaseRuntimeError from "../../src/errors/DatabaseRuntimeError"

test("insert admin", async () => {
    try {
        await AdminRepository.insert({email: "example@example.com", senha: "example123", nome: "example"})
    } catch (e: unknown) {
        console.log((e as DatabaseRuntimeError).LogString())
        // console.log((e as DatabaseRuntimeError).error)
    }
})