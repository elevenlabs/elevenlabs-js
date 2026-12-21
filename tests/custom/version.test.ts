import { readFileSync } from "node:fs";
import { join } from "node:path";
import { SDK_VERSION } from "../../src/wrapper/version";

describe("SDK_VERSION", () => {
    it("matches package.json", () => {
        const packageJson = JSON.parse(readFileSync(join(__dirname, "../../package.json"), "utf8"));
        expect(SDK_VERSION).toBe(packageJson.version);
    });
});
