import { describe, it, expect } from '@jest/globals';
import {
  conversationAsrUsageModel,
  conversationAsrUsageModelRequest,
  conversationAsrUsageModelResponse,
} from '../../../../src/api/types/ConversationAsrUsageModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationAsrUsageModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      asrModel: 'test-value',
      totalTranscriptionCalls: 1,
      totalAudioInputSeconds: 1,
    } as never;
    const wire = conversationAsrUsageModelRequest.jsonOrThrow(value);
    const roundTripped = conversationAsrUsageModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit asrModel', () => {
    const value = { totalTranscriptionCalls: 1, totalAudioInputSeconds: 1 } as never;
    const wire = conversationAsrUsageModelRequest.jsonOrThrow(value);
    const roundTripped = conversationAsrUsageModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit totalTranscriptionCalls', () => {
    const value = { asrModel: 'test-value', totalAudioInputSeconds: 1 } as never;
    const wire = conversationAsrUsageModelRequest.jsonOrThrow(value);
    const roundTripped = conversationAsrUsageModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit totalAudioInputSeconds', () => {
    const value = { asrModel: 'test-value', totalTranscriptionCalls: 1 } as never;
    const wire = conversationAsrUsageModelRequest.jsonOrThrow(value);
    const roundTripped = conversationAsrUsageModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
