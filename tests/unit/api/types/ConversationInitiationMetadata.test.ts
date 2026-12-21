import { describe, it, expect } from '@jest/globals';
import {
  conversationInitiationMetadata,
  conversationInitiationMetadataRequest,
  conversationInitiationMetadataResponse,
} from '../../../../src/api/types/ConversationInitiationMetadata';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationInitiationMetadata', () => {
  it('round-trips fully populated', () => {
    const value = {
      conversationInitiationMetadataEvent: {
        conversationId: 'test-value',
        agentOutputAudioFormat: 'pcm_8000',
        userInputAudioFormat: 'pcm_8000',
      },
      type: 'conversation_initiation_metadata',
    } as never;
    const wire = conversationInitiationMetadataRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      conversationInitiationMetadataEvent: {
        conversationId: 'test-value',
        agentOutputAudioFormat: 'pcm_8000',
        userInputAudioFormat: 'pcm_8000',
      },
    } as never;
    const wire = conversationInitiationMetadataRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
