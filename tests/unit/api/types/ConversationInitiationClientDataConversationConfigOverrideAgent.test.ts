import { describe, it, expect } from '@jest/globals';
import {
  conversationInitiationClientDataConversationConfigOverrideAgent,
  conversationInitiationClientDataConversationConfigOverrideAgentRequest,
  conversationInitiationClientDataConversationConfigOverrideAgentResponse,
} from '../../../../src/api/types/ConversationInitiationClientDataConversationConfigOverrideAgent';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationInitiationClientDataConversationConfigOverrideAgent', () => {
  it('round-trips fully populated', () => {
    const value = {
      firstMessage: 'test-value',
      language: 'test-value',
      maxConversationDurationMessage: 'test-value',
      prompt: {
        prompt: 'test-value',
        llm: 'gpt-4o-mini',
        reasoningEffort: 'none',
        toolIds: ['test-value'],
        toolIdsStrict: true,
        nativeMcpServerIds: ['test-value'],
        knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value' }],
      },
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideAgentRequest.jsonOrThrow(value);
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideAgentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit firstMessage', () => {
    const value = {
      language: 'test-value',
      maxConversationDurationMessage: 'test-value',
      prompt: {
        prompt: 'test-value',
        llm: 'gpt-4o-mini',
        reasoningEffort: 'none',
        toolIds: ['test-value'],
        toolIdsStrict: true,
        nativeMcpServerIds: ['test-value'],
        knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value' }],
      },
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideAgentRequest.jsonOrThrow(value);
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideAgentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit language', () => {
    const value = {
      firstMessage: 'test-value',
      maxConversationDurationMessage: 'test-value',
      prompt: {
        prompt: 'test-value',
        llm: 'gpt-4o-mini',
        reasoningEffort: 'none',
        toolIds: ['test-value'],
        toolIdsStrict: true,
        nativeMcpServerIds: ['test-value'],
        knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value' }],
      },
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideAgentRequest.jsonOrThrow(value);
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideAgentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxConversationDurationMessage', () => {
    const value = {
      firstMessage: 'test-value',
      language: 'test-value',
      prompt: {
        prompt: 'test-value',
        llm: 'gpt-4o-mini',
        reasoningEffort: 'none',
        toolIds: ['test-value'],
        toolIdsStrict: true,
        nativeMcpServerIds: ['test-value'],
        knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value' }],
      },
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideAgentRequest.jsonOrThrow(value);
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideAgentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit prompt', () => {
    const value = {
      firstMessage: 'test-value',
      language: 'test-value',
      maxConversationDurationMessage: 'test-value',
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideAgentRequest.jsonOrThrow(value);
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideAgentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
