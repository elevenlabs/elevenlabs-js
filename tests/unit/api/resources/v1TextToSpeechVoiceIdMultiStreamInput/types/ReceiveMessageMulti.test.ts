import { describe, it, expect } from '@jest/globals';
import {
  receiveMessageMulti,
  receiveMessageMultiRequest,
  receiveMessageMultiResponse,
} from '../../../../../../src/api/resources/v1TextToSpeechVoiceIdMultiStreamInput/types/ReceiveMessageMulti';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceiveMessageMulti', () => {
  it('accepts branch: AudioOutputMulti', () => {
    const value = {
      audio: 'test-value',
      isFinal: true,
      normalizedAlignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
      alignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
      contextId: 'test-value',
    } as never;
    expect(() =>
      receiveMessageMultiResponse.parseOrThrow(receiveMessageMultiRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: FinalOutputMulti', () => {
    const value = { isFinal: true, contextId: 'test-value' } as never;
    expect(() =>
      receiveMessageMultiResponse.parseOrThrow(receiveMessageMultiRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
