import { describe, it, expect } from '@jest/globals';
import {
  attentionPageResponse,
  attentionPageResponseRequest,
  attentionPageResponseResponse,
} from '../../../../src/api/types/AttentionPageResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AttentionPageResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      attention: [
        {
          attentionId: 'test-value',
          campaignId: 'test-value',
          reason: 'test-value',
          detail: 'test-value',
          status: 'open',
          retryable: true,
          resolution: 'test-value',
          createdAtUnix: 1,
          updatedAtUnix: 1,
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = attentionPageResponseRequest.jsonOrThrow(value);
    const roundTripped = attentionPageResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
