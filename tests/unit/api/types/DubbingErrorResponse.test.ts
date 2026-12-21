import { describe, it, expect } from '@jest/globals';
import {
  dubbingErrorResponse,
  dubbingErrorResponseRequest,
  dubbingErrorResponseResponse,
} from '../../../../src/api/types/DubbingErrorResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DubbingErrorResponse', () => {
  it('round-trips fully populated', () => {
    const value = { code: 'test-value', message: 'test-value', retryable: true } as never;
    const wire = dubbingErrorResponseRequest.jsonOrThrow(value);
    const roundTripped = dubbingErrorResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string code', () => {
    const value = { code: 42, message: 'test-value', retryable: true } as unknown;
    expect(() => dubbingErrorResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
