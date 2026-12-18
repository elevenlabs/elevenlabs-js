import { describe, it, expect } from '@jest/globals';
import {
  voiceSegment,
  voiceSegmentRequest,
  voiceSegmentResponse,
} from '../../../../src/api/types/VoiceSegment';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('VoiceSegment', () => {
  it('round-trips fully populated', () => {
    const value = {
      voiceId: 'test-value',
      startTimeSeconds: 1,
      endTimeSeconds: 1,
      characterStartIndex: 1,
      characterEndIndex: 1,
      dialogueInputIndex: 1,
    } as never;
    const wire = voiceSegmentRequest.jsonOrThrow(value);
    const roundTripped = voiceSegmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string voiceId', () => {
    const value = {
      voiceId: 42,
      startTimeSeconds: 1,
      endTimeSeconds: 1,
      characterStartIndex: 1,
      characterEndIndex: 1,
      dialogueInputIndex: 1,
    } as unknown;
    expect(() => voiceSegmentRequest.jsonOrThrow(value)).toThrow();
  });
});
