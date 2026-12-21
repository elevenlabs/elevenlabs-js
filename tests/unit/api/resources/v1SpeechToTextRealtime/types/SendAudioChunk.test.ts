import { describe, it, expect } from '@jest/globals';
import {
  sendAudioChunk,
  sendAudioChunkRequest,
  sendAudioChunkResponse,
} from '../../../../../../src/api/resources/v1SpeechToTextRealtime/types/SendAudioChunk';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SendAudioChunk', () => {
  it('accepts branch: InputAudioChunk', () => {
    const value = {
      messageType: 'test-value',
      audioBase64: 'test-value',
      commit: true,
      previousText: 'test-value',
      keytermLibrary: ['test-value'],
    } as never;
    expect(() =>
      sendAudioChunkResponse.parseOrThrow(sendAudioChunkRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: UpdateKeyterms', () => {
    const value = { messageType: 'update_keyterms', keyterms: ['test-value'] } as never;
    expect(() =>
      sendAudioChunkResponse.parseOrThrow(sendAudioChunkRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
