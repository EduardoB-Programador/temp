import type HTTPStatus from "./HTTPStatus";
import type LogString from "./LogError";

export default class DrizzleConnectionError extends Error implements HTTPStatus, LogString {
    status = 500

    constructor(message: string) {
        super(message)
    }

    LogString(): string {
        return `DrizzleConnectionError [${this.status}]: ${this.message}\n`
    }
}