import { configInvalid } from "./errors";

export function isLoopback(host: string): boolean {
    const h = host.replace(/^\[/, "").replace(/\]$/, "").toLowerCase();
    return h === "localhost" || h === "::1" || /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(h);
}

/** Plain http is allowed only on loopback, so the conformance harness can run. */
export function requireHttpsOrLoopback(url: string, what: string): void {
    let parsed: URL;
    try {
        parsed = new URL(url);
    } catch {
        throw configInvalid(`${what} must be https (plain http only on loopback)`);
    }
    if (parsed.protocol === "https:" || (parsed.protocol === "http:" && isLoopback(parsed.hostname))) {
        return;
    }
    throw configInvalid(`${what} must be https (plain http only on loopback)`);
}
