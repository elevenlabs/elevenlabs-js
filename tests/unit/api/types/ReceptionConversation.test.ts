import { describe, it, expect } from '@jest/globals';
import {
  receptionConversation,
  receptionConversationRequest,
  receptionConversationResponse,
} from '../../../../src/api/types/ReceptionConversation';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionConversation', () => {
  it('round-trips fully populated', () => {
    const value = {
      conversationId: 'test-value',
      workspaceId: 'test-value',
      agentId: 'test-value',
      channel: 'phone',
      direction: 'inbound',
      callSid: 'test-value',
      status: 'initiated',
      startTimeUnixSecs: 1,
      callDurationSecs: 1,
      usage: {
        channels: [{ channel: 'phone', quantity: 1 }],
        llmTokens: [{ chargeType: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 }],
        state: 'within_allowance',
      },
      analysis: {
        title: 'test-value',
        summary: 'test-value',
        intent: 'test-value',
        priority: 'emergency',
        isSpam: true,
      },
    } as never;
    const wire = receptionConversationRequest.jsonOrThrow(value);
    const roundTripped = receptionConversationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string conversationId', () => {
    const value = {
      conversationId: 42,
      workspaceId: 'test-value',
      agentId: 'test-value',
      channel: 'phone',
      direction: 'inbound',
      callSid: 'test-value',
      status: 'initiated',
      startTimeUnixSecs: 1,
      callDurationSecs: 1,
      usage: {
        channels: [{ channel: 'phone', quantity: 1 }],
        llmTokens: [{ chargeType: 'llm_input_tokens', model: 'gpt-4o-mini', quantity: 1 }],
        state: 'within_allowance',
      },
      analysis: {
        title: 'test-value',
        summary: 'test-value',
        intent: 'test-value',
        priority: 'emergency',
        isSpam: true,
      },
    } as unknown;
    expect(() => receptionConversationRequest.jsonOrThrow(value)).toThrow();
  });
});
