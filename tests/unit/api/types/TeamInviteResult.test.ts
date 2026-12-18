import { describe, it, expect } from '@jest/globals';
import {
  teamInviteResult,
  teamInviteResultRequest,
  teamInviteResultResponse,
} from '../../../../src/api/types/TeamInviteResult';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TeamInviteResult', () => {
  it('round-trips fully populated', () => {
    const value = { email: 'test-value', outcome: 'invited', errorStatus: 'test-value' } as never;
    const wire = teamInviteResultRequest.jsonOrThrow(value);
    const roundTripped = teamInviteResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit errorStatus', () => {
    const value = { email: 'test-value', outcome: 'invited' } as never;
    const wire = teamInviteResultRequest.jsonOrThrow(value);
    const roundTripped = teamInviteResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string email', () => {
    const value = { email: 42, outcome: 'invited', errorStatus: 'test-value' } as unknown;
    expect(() => teamInviteResultRequest.jsonOrThrow(value)).toThrow();
  });
});
