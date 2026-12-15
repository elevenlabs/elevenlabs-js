import type { EventEmitter } from "node:events";

export function emitSafeError(
    emitter: EventEmitter,
    event: string | symbol,
    error: unknown,
): void {
    if (emitter.listenerCount(event) > 0) {
        emitter.emit(event, error);
    } else {
        console.error(error);
    }
}