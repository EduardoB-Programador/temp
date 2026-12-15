import { compare, hash } from "bcrypt-ts";
import { createHash } from "node:crypto"

const bcrypt_salt = 13

export async function bcryptHash(texto: string) {
    return await hash(texto, bcrypt_salt)
}

export async function compararHashes(hash: string, texto: string) {
    return await compare(texto, hash)
}

export async function sha256(texto: string) {
    let toHash = texto

    for (let i = 0; i < 2**12; i++) {
        toHash = createHash("sha256").update(toHash, "utf-8").digest('hex')
    }
    return toHash
}