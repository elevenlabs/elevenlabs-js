import { describe, it, expect } from '@jest/globals';
import {
  audioOutputMulti,
  audioOutputMultiRequest,
  audioOutputMultiResponse,
} from '../../../../src/api/types/AudioOutputMulti';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AudioOutputMulti', () => {
  it('round-trips fully populated', () => {
    const value = {
      audio: 'test-value',
      isFinal: true,
      normalizedAlignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
      alignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
      contextId: 'test-value',
    } as never;
    const wire = audioOutputMultiRequest.jsonOrThrow(value);
    const roundTripped = audioOutputMultiResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isFinal', () => {
    const value = {
      audio: 'test-value',
      normalizedAlignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
      alignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
      contextId: 'test-value',
    } as never;
    const wire = audioOutputMultiRequest.jsonOrThrow(value);
    const roundTripped = audioOutputMultiResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit normalizedAlignment', () => {
    const value = {
      audio: 'test-value',
      isFinal: true,
      alignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
      contextId: 'test-value',
    } as never;
    const wire = audioOutputMultiRequest.jsonOrThrow(value);
    const roundTripped = audioOutputMultiResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit alignment', () => {
    const value = {
      audio: 'test-value',
      isFinal: true,
      normalizedAlignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
      contextId: 'test-value',
    } as never;
    const wire = audioOutputMultiRequest.jsonOrThrow(value);
    const roundTripped = audioOutputMultiResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit contextId', () => {
    const value = {
      audio: 'test-value',
      isFinal: true,
      normalizedAlignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
      alignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
    } as never;
    const wire = audioOutputMultiRequest.jsonOrThrow(value);
    const roundTripped = audioOutputMultiResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string audio', () => {
    const value = {
      audio: 42,
      isFinal: true,
      normalizedAlignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
      alignment: { chars: ['test-value'], charStartTimesMs: [1], charDurationsMs: [1] },
      contextId: 'test-value',
    } as unknown;
    expect(() => audioOutputMultiRequest.jsonOrThrow(value)).toThrow();
  });
});
