import { describe, it, expect } from '@jest/globals';
import {
  resellerWorkspaceUsage,
  resellerWorkspaceUsageRequest,
  resellerWorkspaceUsageResponse,
} from '../../../../src/api/types/ResellerWorkspaceUsage';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResellerWorkspaceUsage', () => {
  it('round-trips fully populated', () => {
    const value = {
      channels: [{ channel: 'phone', quantity: 1 }],
      llmTokens: [{ chargeType: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 }],
      workspaceId: 'test-value',
      businessName: 'test-value',
      metadata: { key: 'test-value' },
      phoneNumbers: ['test-value'],
      receptionists: [
        {
          channels: [{ channel: 'phone', quantity: 1 }],
          llmTokens: [{ chargeType: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 }],
          agentId: 'test-value',
        },
      ],
    } as never;
    const wire = resellerWorkspaceUsageRequest.jsonOrThrow(value);
    const roundTripped = resellerWorkspaceUsageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit metadata', () => {
    const value = {
      channels: [{ channel: 'phone', quantity: 1 }],
      llmTokens: [{ chargeType: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 }],
      workspaceId: 'test-value',
      businessName: 'test-value',
      phoneNumbers: ['test-value'],
      receptionists: [
        {
          channels: [{ channel: 'phone', quantity: 1 }],
          llmTokens: [{ chargeType: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 }],
          agentId: 'test-value',
        },
      ],
    } as never;
    const wire = resellerWorkspaceUsageRequest.jsonOrThrow(value);
    const roundTripped = resellerWorkspaceUsageResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string workspaceId', () => {
    const value = {
      channels: [{ channel: 'phone', quantity: 1 }],
      llmTokens: [{ chargeType: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 }],
      workspaceId: 42,
      businessName: 'test-value',
      metadata: { key: 'test-value' },
      phoneNumbers: ['test-value'],
      receptionists: [
        {
          channels: [{ channel: 'phone', quantity: 1 }],
          llmTokens: [{ chargeType: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 }],
          agentId: 'test-value',
        },
      ],
    } as unknown;
    expect(() => resellerWorkspaceUsageRequest.jsonOrThrow(value)).toThrow();
  });
});
