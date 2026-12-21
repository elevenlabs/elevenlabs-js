import { describe, it, expect } from '@jest/globals';
import {
  ticketSubscriberResponse,
  ticketSubscriberResponseRequest,
  ticketSubscriberResponseResponse,
} from '../../../../src/api/types/TicketSubscriberResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TicketSubscriberResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'human_agent',
      id: 'test-value',
      name: 'test-value',
      email: 'test-value',
    } as never;
    const wire = ticketSubscriberResponseRequest.jsonOrThrow(value);
    const roundTripped = ticketSubscriberResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      type: 'human_agent',
      id: 42,
      name: 'test-value',
      email: 'test-value',
    } as unknown;
    expect(() => ticketSubscriberResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
