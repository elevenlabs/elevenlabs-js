import { describe, it, expect } from '@jest/globals';
import {
  ticketSubscribersChangedEventResponse,
  ticketSubscribersChangedEventResponseRequest,
  ticketSubscribersChangedEventResponseResponse,
} from '../../../../src/api/types/TicketSubscribersChangedEventResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TicketSubscribersChangedEventResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      visibility: 'public',
      author: {
        id: 'test-value',
        firstName: 'test-value',
        lastName: 'test-value',
        fullName: 'test-value',
        email: 'test-value',
        type: 'requester',
      },
      createdAtUnixSecs: 1,
      before: [{ type: 'human_agent', id: 'test-value', name: 'test-value', email: 'test-value' }],
      after: [{ type: 'human_agent', id: 'test-value', name: 'test-value', email: 'test-value' }],
    } as never;
    const wire = ticketSubscribersChangedEventResponseRequest.jsonOrThrow(value);
    const roundTripped = ticketSubscribersChangedEventResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      visibility: 'public',
      author: {
        id: 'test-value',
        firstName: 'test-value',
        lastName: 'test-value',
        fullName: 'test-value',
        email: 'test-value',
        type: 'requester',
      },
      createdAtUnixSecs: 1,
      before: [{ type: 'human_agent', id: 'test-value', name: 'test-value', email: 'test-value' }],
      after: [{ type: 'human_agent', id: 'test-value', name: 'test-value', email: 'test-value' }],
    } as unknown;
    expect(() => ticketSubscribersChangedEventResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
