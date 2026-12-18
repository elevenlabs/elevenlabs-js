import { describe, it, expect } from '@jest/globals';
import {
  subtitlingCommittedSubtitle,
  subtitlingCommittedSubtitleRequest,
  subtitlingCommittedSubtitleResponse,
} from '../../../../src/api/types/SubtitlingCommittedSubtitle';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SubtitlingCommittedSubtitle', () => {
  it('round-trips fully populated', () => {
    const value = { cueIndex: 1, lines: ['test-value'], startMs: 1, endMs: 1 } as never;
    const wire = subtitlingCommittedSubtitleRequest.jsonOrThrow(value);
    const roundTripped = subtitlingCommittedSubtitleResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric cueIndex', () => {
    const value = {
      cueIndex: 'not-a-number',
      lines: ['test-value'],
      startMs: 1,
      endMs: 1,
    } as unknown;
    expect(() => subtitlingCommittedSubtitleRequest.jsonOrThrow(value)).toThrow();
  });
});
