import { describe, it, expect } from '@jest/globals';
import {
  sendSubtitlingStreamMessage,
  sendSubtitlingStreamMessageRequest,
  sendSubtitlingStreamMessageResponse,
} from '../../../../../../src/api/resources/v1SubtitlingRealtime/types/SendSubtitlingStreamMessage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SendSubtitlingStreamMessage', () => {
  it('accepts branch: SubtitlingInputAudioChunk', () => {
    const value = { messageType: 'input_audio_chunk', audioBase64: 'test-value' } as never;
    expect(() =>
      sendSubtitlingStreamMessageResponse.parseOrThrow(
        sendSubtitlingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SubtitlingEndOfStream', () => {
    const value = { messageType: 'end_of_stream' } as never;
    expect(() =>
      sendSubtitlingStreamMessageResponse.parseOrThrow(
        sendSubtitlingStreamMessageRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
