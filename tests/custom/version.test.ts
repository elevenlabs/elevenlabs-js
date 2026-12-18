import packageJson from "../../package.json";
import { SDK_VERSION } from "../../src/wrapper/version";

describe("SDK_VERSION", () => {
    it("matches package.json", () => {
        expect(SDK_VERSION).toBe(packageJson.version);
    });
});
