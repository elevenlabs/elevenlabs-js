import { configInvalid } from "./errors";

export function isLoopback(host: string): boolean {
    const h = host.replace(/^\[/, "").replace(/\]$/, "").toLowerCase();
    return h === "localhost" || h === "::1" || /^127\.\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(h);
}

/** Plain http is allowed only on loopback, so the conformance harness can run. */
export function requireHttpsOrLoopback(url: string, what: string): void {
    requireScheme(url, what, "https:", "http:");
}

/** The same rule for a URL that is about to carry the WIF token: https/wss, or http/ws only on loopback. */
export function requireSecureTransport(url: string, what: string): void {
    const parsed = parse(url);
    const scheme = parsed?.protocol === "ws:" || parsed?.protocol === "wss:" ? ["wss:", "ws:"] : ["https:", "http:"];
    requireScheme(url, what, scheme[0] as string, scheme[1] as string);
}

function requireScheme(url: string, what: string, secure: string, plain: string): void {
    const parsed = parse(url);
    if (parsed?.protocol === secure || (parsed?.protocol === plain && isLoopback(parsed.hostname))) {
        return;
    }
    const name = secure.slice(0, -1);
    throw configInvalid(`${what} must be ${name} (plain ${plain.slice(0, -1)} only on loopback)`);
}

function parse(url: string): URL | undefined {
    try {
        return new URL(url);
    } catch {
        return undefined;
    }
}
