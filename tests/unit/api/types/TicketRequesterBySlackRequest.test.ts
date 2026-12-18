import { describe, it, expect } from '@jest/globals';
import {
  ticketRequesterBySlackRequest,
  ticketRequesterBySlackRequestRequest,
  ticketRequesterBySlackRequestResponse,
} from '../../../../src/api/types/TicketRequesterBySlackRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TicketRequesterBySlackRequest', () => {
  it('round-trips fully populated', () => {
    const value = { teamId: 'test-value', userId: 'test-value', fullName: 'test-value' } as never;
    const wire = ticketRequesterBySlackRequestRequest.jsonOrThrow(value);
    const roundTripped = ticketRequesterBySlackRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fullName', () => {
    const value = { teamId: 'test-value', userId: 'test-value' } as never;
    const wire = ticketRequesterBySlackRequestRequest.jsonOrThrow(value);
    const roundTripped = ticketRequesterBySlackRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string teamId', () => {
    const value = { teamId: 42, userId: 'test-value', fullName: 'test-value' } as unknown;
    expect(() => ticketRequesterBySlackRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
