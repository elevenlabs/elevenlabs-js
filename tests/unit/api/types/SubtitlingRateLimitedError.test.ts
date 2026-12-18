import { describe, it, expect } from '@jest/globals';
import {
  subtitlingRateLimitedError,
  subtitlingRateLimitedErrorRequest,
  subtitlingRateLimitedErrorResponse,
} from '../../../../src/api/types/SubtitlingRateLimitedError';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SubtitlingRateLimitedError', () => {
  it('round-trips fully populated', () => {
    const value = { error: 'test-value' } as never;
    const wire = subtitlingRateLimitedErrorRequest.jsonOrThrow(value);
    const roundTripped = subtitlingRateLimitedErrorResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string error', () => {
    const value = { error: 42 } as unknown;
    expect(() => subtitlingRateLimitedErrorRequest.jsonOrThrow(value)).toThrow();
  });
});
