import * as fs from "fs";
import { env } from "./env";
import { configInvalid } from "./errors";

export const TEST_CLOCK_ENV = "ELEVENLABS_TEST_CLOCK_PATH";

let warned = false;

let last: { monotonic: number; wall: number; value: number } | undefined;

/**
 * Seconds on the WIF clock, or the test clock file when ELEVENLABS_TEST_CLOCK_PATH is set. Each step is
 * the larger of the monotonic and wall-clock steps: the monotonic clock stops while the host is
 * suspended, and the wall clock can be set back, so either alone could make a token look younger.
 */
export function now(): number {
    const path = env(TEST_CLOCK_ENV);
    if (path === undefined) {
        const monotonic = performance.now() / 1000;
        const wall = Date.now() / 1000;
        if (last === undefined) {
            last = { monotonic, wall, value: monotonic };
        } else {
            const step = Math.max(monotonic - last.monotonic, wall - last.wall, 0);
            last = { monotonic, wall, value: last.value + step };
        }
        return last.value;
    }
    if (!warned) {
        warned = true;
        console.warn("ElevenLabs WIF test clock active");
    }
    let text: string;
    try {
        text = fs.readFileSync(path, "utf-8");
    } catch (e) {
        throw configInvalid(`test clock ${path} is unreadable (${(e as { code?: string }).code ?? "error"})`);
    }
    const value = Number(text.trim());
    if (text.trim() === "" || !Number.isFinite(value)) {
        throw configInvalid(`test clock ${path} is not a number`);
    }
    return value;
}
