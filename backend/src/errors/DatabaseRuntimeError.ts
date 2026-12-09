import type HTTPStatus from "./HTTPStatus";
import type LogString from "./LogError";

export default class DatabaseRuntimeError extends Error implements HTTPStatus, LogString {
    status: number
    error?:unknown

    constructor(message: string, status: number, error?: unknown) {
        super(message)
        this.status = status
        this.error = error
    }

    LogString(): string {
        if (!this.error)
            return `DatabaseError [${this.status}]: ${this.message}`
        return `DatabaseError [${this.status}]: ${this.message}\n::${this.error}`
    }
}