import { describe, it, expect } from '@jest/globals';
import {
  conversationTtsUsageModel,
  conversationTtsUsageModelRequest,
  conversationTtsUsageModelResponse,
} from '../../../../src/api/types/ConversationTtsUsageModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationTtsUsageModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      primaryTtsModel: 'test-value',
      totalAudioOutputSeconds: 1,
      totalCharacters: 1,
      perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
    } as never;
    const wire = conversationTtsUsageModelRequest.jsonOrThrow(value);
    const roundTripped = conversationTtsUsageModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit primaryTtsModel', () => {
    const value = {
      totalAudioOutputSeconds: 1,
      totalCharacters: 1,
      perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
    } as never;
    const wire = conversationTtsUsageModelRequest.jsonOrThrow(value);
    const roundTripped = conversationTtsUsageModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit totalAudioOutputSeconds', () => {
    const value = {
      primaryTtsModel: 'test-value',
      totalCharacters: 1,
      perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
    } as never;
    const wire = conversationTtsUsageModelRequest.jsonOrThrow(value);
    const roundTripped = conversationTtsUsageModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit totalCharacters', () => {
    const value = {
      primaryTtsModel: 'test-value',
      totalAudioOutputSeconds: 1,
      perVoiceUsage: [{ voiceId: 'test-value', audioOutputSeconds: 1 }],
    } as never;
    const wire = conversationTtsUsageModelRequest.jsonOrThrow(value);
    const roundTripped = conversationTtsUsageModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit perVoiceUsage', () => {
    const value = {
      primaryTtsModel: 'test-value',
      totalAudioOutputSeconds: 1,
      totalCharacters: 1,
    } as never;
    const wire = conversationTtsUsageModelRequest.jsonOrThrow(value);
    const roundTripped = conversationTtsUsageModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
