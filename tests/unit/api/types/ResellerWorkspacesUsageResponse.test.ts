import { describe, it, expect } from '@jest/globals';
import {
  resellerWorkspacesUsageResponse,
  resellerWorkspacesUsageResponseRequest,
  resellerWorkspacesUsageResponseResponse,
} from '../../../../src/api/types/ResellerWorkspacesUsageResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ResellerWorkspacesUsageResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      startUnix: 1,
      endUnix: 1,
      workspaces: [
        {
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
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = resellerWorkspacesUsageResponseRequest.jsonOrThrow(value);
    const roundTripped = resellerWorkspacesUsageResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      startUnix: 1,
      endUnix: 1,
      workspaces: [
        {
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
        },
      ],
      hasMore: true,
    } as never;
    const wire = resellerWorkspacesUsageResponseRequest.jsonOrThrow(value);
    const roundTripped = resellerWorkspacesUsageResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasMore', () => {
    const value = {
      startUnix: 1,
      endUnix: 1,
      workspaces: [
        {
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
        },
      ],
      nextCursor: 'test-value',
    } as never;
    const wire = resellerWorkspacesUsageResponseRequest.jsonOrThrow(value);
    const roundTripped = resellerWorkspacesUsageResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric startUnix', () => {
    const value = {
      startUnix: 'not-a-number',
      endUnix: 1,
      workspaces: [
        {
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
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as unknown;
    expect(() => resellerWorkspacesUsageResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
