import * as fs from "fs";
import { env } from "./env";
import { configInvalid } from "./errors";

export const TEST_CLOCK_ENV = "ELEVENLABS_TEST_CLOCK_PATH";

let warned = false;

/** Seconds on the WIF clock: monotonic, or the test clock file when ELEVENLABS_TEST_CLOCK_PATH is set. */
export function now(): number {
    const path = env(TEST_CLOCK_ENV);
    if (path === undefined) {
        return performance.now() / 1000;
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
