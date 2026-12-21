import { describe, it, expect } from '@jest/globals';
import {
  createTicketMessageRequest,
  createTicketMessageRequestRequest,
  createTicketMessageRequestResponse,
} from '../../../../../../../../src/api/resources/customerSupport/resources/tickets/types/CreateTicketMessageRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateTicketMessageRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      author: { type: 'requester' },
      body: 'test-value',
      visibility: 'public',
      status: 'open',
    } as never;
    const wire = createTicketMessageRequestRequest.jsonOrThrow(value);
    const roundTripped = createTicketMessageRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = {
      author: { type: 'requester' },
      body: 'test-value',
      visibility: 'public',
    } as never;
    const wire = createTicketMessageRequestRequest.jsonOrThrow(value);
    const roundTripped = createTicketMessageRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string body', () => {
    const value = {
      author: { type: 'requester' },
      body: 42,
      visibility: 'public',
      status: 'open',
    } as unknown;
    expect(() => createTicketMessageRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
