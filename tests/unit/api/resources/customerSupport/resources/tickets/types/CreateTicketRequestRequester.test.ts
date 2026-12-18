import { describe, it, expect } from '@jest/globals';
import {
  createTicketRequestRequester,
  createTicketRequestRequesterRequest,
  createTicketRequestRequesterResponse,
} from '../../../../../../../../src/api/resources/customerSupport/resources/tickets/types/CreateTicketRequestRequester';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateTicketRequestRequester', () => {
  it('accepts branch: TicketRequesterByUserIdRequest', () => {
    const value = { value: 'test-value', type: 'user_id' } as never;
    expect(() =>
      createTicketRequestRequesterResponse.parseOrThrow(
        createTicketRequestRequesterRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TicketRequesterByEmailRequest', () => {
    const value = { value: 'test-value', fullName: 'test-value', type: 'email' } as never;
    expect(() =>
      createTicketRequestRequesterResponse.parseOrThrow(
        createTicketRequestRequesterRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: TicketRequesterBySlackRequest', () => {
    const value = {
      teamId: 'test-value',
      userId: 'test-value',
      fullName: 'test-value',
      type: 'slack',
    } as never;
    expect(() =>
      createTicketRequestRequesterResponse.parseOrThrow(
        createTicketRequestRequesterRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
