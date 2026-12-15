import { test } from "bun:test"
import { bcryptHash, compararHashes, sha256 } from "../../src/util/functions";

test("Bcrypt hash", async () => {
    const hash = await bcryptHash("12345")
    console.log(hash)
})

test("Bcrypt compare", async () => {
    const hash = await bcryptHash("12345")
    const resultado = await compararHashes(hash, "123450")
    console.log(resultado)
})

test("SHA256 hash", async () => {
    const hash = await sha256("12345")
    console.log(hash)
})