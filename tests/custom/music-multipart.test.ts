import { describe, expect, it } from "@jest/globals";
import { Music } from "../../src/wrapper/music";

describe("Music.composeDetailed", () => {
    it.each(["\n", "\r\n"])("preserves header-like bytes in audio with %j line endings", async (eol) => {
        const headers = [
            "--song",
            "Content-Type: application/json",
            "",
            '{"composition_plan":{},"song_metadata":{"title":"Example"}}',
            "--song",
            "Content-Type: application/octet-stream",
            "",
            "",
        ].join(eol);
        const audio = Buffer.from([0, 255, 10, 10, 1, 13, 10, 13, 10, 2]);
        const body = Buffer.concat([Buffer.from(headers), audio, Buffer.from(`${eol}--song--${eol}`)]);
        const music = new Music({
            apiKey: "test",
            fetch: async () => new Response(body, { headers: { "Content-Type": "multipart/mixed; boundary=song" } }),
        });

        const result = await music.composeDetailed({ prompt: "Example" });

        expect(result.audio).toEqual(audio);
        expect(result.json.songMetadata.title).toBe("Example");
    });
});
