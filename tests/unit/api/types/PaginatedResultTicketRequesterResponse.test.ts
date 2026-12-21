import { describe, it, expect } from '@jest/globals';
import {
  paginatedResultTicketRequesterResponse,
  paginatedResultTicketRequesterResponseRequest,
  paginatedResultTicketRequesterResponseResponse,
} from '../../../../src/api/types/PaginatedResultTicketRequesterResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PaginatedResultTicketRequesterResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      results: [
        {
          id: 'test-value',
          firstName: 'test-value',
          lastName: 'test-value',
          fullName: 'test-value',
          email: 'test-value',
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = paginatedResultTicketRequesterResponseRequest.jsonOrThrow(value);
    const roundTripped = paginatedResultTicketRequesterResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasMore', () => {
    const value = {
      results: [
        {
          id: 'test-value',
          firstName: 'test-value',
          lastName: 'test-value',
          fullName: 'test-value',
          email: 'test-value',
        },
      ],
      nextCursor: 'test-value',
    } as never;
    const wire = paginatedResultTicketRequesterResponseRequest.jsonOrThrow(value);
    const roundTripped = paginatedResultTicketRequesterResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
