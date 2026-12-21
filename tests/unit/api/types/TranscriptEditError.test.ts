import { describe, it, expect } from '@jest/globals';
import {
  transcriptEditError,
  transcriptEditErrorRequest,
  transcriptEditErrorResponse,
} from '../../../../src/api/types/TranscriptEditError';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TranscriptEditError', () => {
  it('round-trips fully populated', () => {
    const value = { errorType: 'edit_failed', message: 'test-value' } as never;
    const wire = transcriptEditErrorRequest.jsonOrThrow(value);
    const roundTripped = transcriptEditErrorResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string message', () => {
    const value = { errorType: 'edit_failed', message: 42 } as unknown;
    expect(() => transcriptEditErrorRequest.jsonOrThrow(value)).toThrow();
  });
});
