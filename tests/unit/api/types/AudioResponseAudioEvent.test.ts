import { describe, it, expect } from '@jest/globals';
import {
  audioResponseAudioEvent,
  audioResponseAudioEventRequest,
  audioResponseAudioEventResponse,
} from '../../../../src/api/types/AudioResponseAudioEvent';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AudioResponseAudioEvent', () => {
  it('round-trips fully populated', () => {
    const value = {
      audioBase64: 'test-value',
      eventId: 1,
      alignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
      isFinal: true,
    } as never;
    const wire = audioResponseAudioEventRequest.jsonOrThrow(value);
    const roundTripped = audioResponseAudioEventResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit alignment', () => {
    const value = { audioBase64: 'test-value', eventId: 1, isFinal: true } as never;
    const wire = audioResponseAudioEventRequest.jsonOrThrow(value);
    const roundTripped = audioResponseAudioEventResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isFinal', () => {
    const value = {
      audioBase64: 'test-value',
      eventId: 1,
      alignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
    } as never;
    const wire = audioResponseAudioEventRequest.jsonOrThrow(value);
    const roundTripped = audioResponseAudioEventResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string audioBase64', () => {
    const value = {
      audioBase64: 42,
      eventId: 1,
      alignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
      isFinal: true,
    } as unknown;
    expect(() => audioResponseAudioEventRequest.jsonOrThrow(value)).toThrow();
  });
});
