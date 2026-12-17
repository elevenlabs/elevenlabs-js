import { describe, expect, it, jest } from "@jest/globals";
import { toAsyncIterable } from "../../src/wrapper/utils";

describe("toAsyncIterable", () => {
    it("cancels the source stream when the consumer stops early", async () => {
        const cancel = jest.fn(async () => {});
        const source = new ReadableStream<Uint8Array>({
            start(controller) {
                controller.enqueue(new Uint8Array([1, 2, 3]));
            },
            cancel,
        });

        for await (const chunk of toAsyncIterable(source)) {
            expect(chunk).toEqual(new Uint8Array([1, 2, 3]));
            break;
        }

        expect(cancel).toHaveBeenCalledTimes(1);
    });
});
