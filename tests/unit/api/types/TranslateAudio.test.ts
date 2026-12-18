import { describe, it, expect } from '@jest/globals';
import {
  translateAudio,
  translateAudioRequest,
  translateAudioResponse,
} from '../../../../src/api/types/TranslateAudio';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TranslateAudio', () => {
  it('round-trips fully populated', () => {
    const value = { data: 'test-value', sampleRate: 1 } as never;
    const wire = translateAudioRequest.jsonOrThrow(value);
    const roundTripped = translateAudioResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string data', () => {
    const value = { data: 42, sampleRate: 1 } as unknown;
    expect(() => translateAudioRequest.jsonOrThrow(value)).toThrow();
  });
});
