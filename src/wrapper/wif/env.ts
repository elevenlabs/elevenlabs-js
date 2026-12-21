/** A non-empty environment variable; undefined outside Node, where `process` may not exist. */
export function env(name: string): string | undefined {
    const value = typeof process === "undefined" ? undefined : process.env?.[name];
    return value ? value : undefined;
}
