import { describe, it, expect } from '@jest/globals';
import {
  resellerReceptionistUsage,
  resellerReceptionistUsageRequest,
  resellerReceptionistUsageResponse,
} from '../../../../src/api/types/ResellerReceptionistUsage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResellerReceptionistUsage', () => {
  it('round-trips fully populated', () => {
    const value = {
      channels: [{ channel: 'phone', quantity: 1 }],
      llmTokens: [{ chargeType: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 }],
      agentId: 'test-value',
    } as never;
    const wire = resellerReceptionistUsageRequest.jsonOrThrow(value);
    const roundTripped = resellerReceptionistUsageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
