import { describe, it, expect } from '@jest/globals';
import {
  createTicketMessageResponse,
  createTicketMessageResponseRequest,
  createTicketMessageResponseResponse,
} from '../../../../src/api/types/CreateTicketMessageResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateTicketMessageResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      ticketId: 'test-value',
      event: {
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
        type: 'message',
        body: 'test-value',
      },
    } as never;
    const wire = createTicketMessageResponseRequest.jsonOrThrow(value);
    const roundTripped = createTicketMessageResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string ticketId', () => {
    const value = {
      ticketId: 42,
      event: {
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
        type: 'message',
        body: 'test-value',
      },
    } as unknown;
    expect(() => createTicketMessageResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
