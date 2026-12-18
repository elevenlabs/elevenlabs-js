import { describe, it, expect } from '@jest/globals';
import {
  conversationInitiationMetadataConversationInitiationMetadataEvent,
  conversationInitiationMetadataConversationInitiationMetadataEventRequest,
  conversationInitiationMetadataConversationInitiationMetadataEventResponse,
} from '../../../../src/api/types/ConversationInitiationMetadataConversationInitiationMetadataEvent';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationInitiationMetadataConversationInitiationMetadataEvent', () => {
  it('round-trips fully populated', () => {
    const value = {
      conversationId: 'test-value',
      agentOutputAudioFormat: 'pcm_8000',
      userInputAudioFormat: 'pcm_8000',
    } as never;
    const wire =
      conversationInitiationMetadataConversationInitiationMetadataEventRequest.jsonOrThrow(value);
    const roundTripped =
      conversationInitiationMetadataConversationInitiationMetadataEventResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string conversationId', () => {
    const value = {
      conversationId: 42,
      agentOutputAudioFormat: 'pcm_8000',
      userInputAudioFormat: 'pcm_8000',
    } as unknown;
    expect(() =>
      conversationInitiationMetadataConversationInitiationMetadataEventRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
