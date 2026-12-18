import { describe, it, expect } from '@jest/globals';
import {
  subtitlingSessionStarted,
  subtitlingSessionStartedRequest,
  subtitlingSessionStartedResponse,
} from '../../../../src/api/types/SubtitlingSessionStarted';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SubtitlingSessionStarted', () => {
  it('round-trips fully populated', () => {
    const value = { sessionId: 'test-value', clientSessionId: 'test-value' } as never;
    const wire = subtitlingSessionStartedRequest.jsonOrThrow(value);
    const roundTripped = subtitlingSessionStartedResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit clientSessionId', () => {
    const value = { sessionId: 'test-value' } as never;
    const wire = subtitlingSessionStartedRequest.jsonOrThrow(value);
    const roundTripped = subtitlingSessionStartedResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string sessionId', () => {
    const value = { sessionId: 42, clientSessionId: 'test-value' } as unknown;
    expect(() => subtitlingSessionStartedRequest.jsonOrThrow(value)).toThrow();
  });
});
