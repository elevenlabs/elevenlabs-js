import { describe, it, expect } from '@jest/globals';
import {
  conversationInitiationClientDataConversationConfigOverrideAgentPrompt,
  conversationInitiationClientDataConversationConfigOverrideAgentPromptRequest,
  conversationInitiationClientDataConversationConfigOverrideAgentPromptResponse,
} from '../../../../src/api/types/ConversationInitiationClientDataConversationConfigOverrideAgentPrompt';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationInitiationClientDataConversationConfigOverrideAgentPrompt', () => {
  it('round-trips fully populated', () => {
    const value = {
      prompt: 'test-value',
      llm: 'gpt-4o-mini',
      reasoningEffort: 'none',
      toolIds: ['test-value'],
      toolIdsStrict: true,
      nativeMcpServerIds: ['test-value'],
      knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' }],
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideAgentPromptRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideAgentPromptResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit prompt', () => {
    const value = {
      llm: 'gpt-4o-mini',
      reasoningEffort: 'none',
      toolIds: ['test-value'],
      toolIdsStrict: true,
      nativeMcpServerIds: ['test-value'],
      knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' }],
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideAgentPromptRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideAgentPromptResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit llm', () => {
    const value = {
      prompt: 'test-value',
      reasoningEffort: 'none',
      toolIds: ['test-value'],
      toolIdsStrict: true,
      nativeMcpServerIds: ['test-value'],
      knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' }],
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideAgentPromptRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideAgentPromptResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reasoningEffort', () => {
    const value = {
      prompt: 'test-value',
      llm: 'gpt-4o-mini',
      toolIds: ['test-value'],
      toolIdsStrict: true,
      nativeMcpServerIds: ['test-value'],
      knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' }],
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideAgentPromptRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideAgentPromptResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolIds', () => {
    const value = {
      prompt: 'test-value',
      llm: 'gpt-4o-mini',
      reasoningEffort: 'none',
      toolIdsStrict: true,
      nativeMcpServerIds: ['test-value'],
      knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' }],
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideAgentPromptRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideAgentPromptResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolIdsStrict', () => {
    const value = {
      prompt: 'test-value',
      llm: 'gpt-4o-mini',
      reasoningEffort: 'none',
      toolIds: ['test-value'],
      nativeMcpServerIds: ['test-value'],
      knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' }],
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideAgentPromptRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideAgentPromptResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nativeMcpServerIds', () => {
    const value = {
      prompt: 'test-value',
      llm: 'gpt-4o-mini',
      reasoningEffort: 'none',
      toolIds: ['test-value'],
      toolIdsStrict: true,
      knowledgeBase: [{ type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' }],
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideAgentPromptRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideAgentPromptResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit knowledgeBase', () => {
    const value = {
      prompt: 'test-value',
      llm: 'gpt-4o-mini',
      reasoningEffort: 'none',
      toolIds: ['test-value'],
      toolIdsStrict: true,
      nativeMcpServerIds: ['test-value'],
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideAgentPromptRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideAgentPromptResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
