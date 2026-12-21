import { describe, it, expect } from '@jest/globals';
import {
  receptionConversationUsage,
  receptionConversationUsageRequest,
  receptionConversationUsageResponse,
} from '../../../../src/api/types/ReceptionConversationUsage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionConversationUsage', () => {
  it('round-trips fully populated', () => {
    const value = {
      channels: [{ channel: 'phone', quantity: 1 }],
      llmTokens: [{ chargeType: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 }],
      state: 'within_allowance',
    } as never;
    const wire = receptionConversationUsageRequest.jsonOrThrow(value);
    const roundTripped = receptionConversationUsageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
