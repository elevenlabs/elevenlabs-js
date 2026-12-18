import { describe, it, expect } from '@jest/globals';
import {
  conversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem,
  initiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemRequest,
  initiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemResponse,
} from '../../../../src/api/types/ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationInitiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItem', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'file',
      name: 'test-value',
      id: 'test-value',
      usageMode: 'prompt',
    } as never;
    const wire =
      initiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      initiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit usageMode', () => {
    const value = { type: 'file', name: 'test-value', id: 'test-value' } as never;
    const wire =
      initiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      initiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = { type: 'file', name: 42, id: 'test-value', usageMode: 'prompt' } as unknown;
    expect(() =>
      initiationClientDataConversationConfigOverrideAgentPromptKnowledgeBaseItemRequest.jsonOrThrow(
        value,
      ),
    ).toThrow();
  });
});
