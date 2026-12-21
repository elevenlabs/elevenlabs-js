import { describe, it, expect } from '@jest/globals';
import {
  conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem,
  conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemRequest,
  conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemResponse,
} from '../../../../src/api/types/ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItem', () => {
  it('round-trips fully populated', () => {
    const value = {
      label: 'test-value',
      voiceId: 'test-value',
      description: 'test-value',
      language: 'test-value',
      modelFamily: 'turbo',
      optimizeStreamingLatency: 0,
      stability: 0,
      speed: 0.7,
      similarityBoost: 0,
      cloneStrength: 0,
      gainDb: -12,
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      label: 'test-value',
      voiceId: 'test-value',
      language: 'test-value',
      modelFamily: 'turbo',
      optimizeStreamingLatency: 0,
      stability: 0,
      speed: 0.7,
      similarityBoost: 0,
      cloneStrength: 0,
      gainDb: -12,
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit language', () => {
    const value = {
      label: 'test-value',
      voiceId: 'test-value',
      description: 'test-value',
      modelFamily: 'turbo',
      optimizeStreamingLatency: 0,
      stability: 0,
      speed: 0.7,
      similarityBoost: 0,
      cloneStrength: 0,
      gainDb: -12,
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelFamily', () => {
    const value = {
      label: 'test-value',
      voiceId: 'test-value',
      description: 'test-value',
      language: 'test-value',
      optimizeStreamingLatency: 0,
      stability: 0,
      speed: 0.7,
      similarityBoost: 0,
      cloneStrength: 0,
      gainDb: -12,
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit optimizeStreamingLatency', () => {
    const value = {
      label: 'test-value',
      voiceId: 'test-value',
      description: 'test-value',
      language: 'test-value',
      modelFamily: 'turbo',
      stability: 0,
      speed: 0.7,
      similarityBoost: 0,
      cloneStrength: 0,
      gainDb: -12,
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit stability', () => {
    const value = {
      label: 'test-value',
      voiceId: 'test-value',
      description: 'test-value',
      language: 'test-value',
      modelFamily: 'turbo',
      optimizeStreamingLatency: 0,
      speed: 0.7,
      similarityBoost: 0,
      cloneStrength: 0,
      gainDb: -12,
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit speed', () => {
    const value = {
      label: 'test-value',
      voiceId: 'test-value',
      description: 'test-value',
      language: 'test-value',
      modelFamily: 'turbo',
      optimizeStreamingLatency: 0,
      stability: 0,
      similarityBoost: 0,
      cloneStrength: 0,
      gainDb: -12,
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit similarityBoost', () => {
    const value = {
      label: 'test-value',
      voiceId: 'test-value',
      description: 'test-value',
      language: 'test-value',
      modelFamily: 'turbo',
      optimizeStreamingLatency: 0,
      stability: 0,
      speed: 0.7,
      cloneStrength: 0,
      gainDb: -12,
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit cloneStrength', () => {
    const value = {
      label: 'test-value',
      voiceId: 'test-value',
      description: 'test-value',
      language: 'test-value',
      modelFamily: 'turbo',
      optimizeStreamingLatency: 0,
      stability: 0,
      speed: 0.7,
      similarityBoost: 0,
      gainDb: -12,
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit gainDb', () => {
    const value = {
      label: 'test-value',
      voiceId: 'test-value',
      description: 'test-value',
      language: 'test-value',
      modelFamily: 'turbo',
      optimizeStreamingLatency: 0,
      stability: 0,
      speed: 0.7,
      similarityBoost: 0,
      cloneStrength: 0,
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string label', () => {
    const value = {
      label: 42,
      voiceId: 'test-value',
      description: 'test-value',
      language: 'test-value',
      modelFamily: 'turbo',
      optimizeStreamingLatency: 0,
      stability: 0,
      speed: 0.7,
      similarityBoost: 0,
      cloneStrength: 0,
      gainDb: -12,
    } as unknown;
    expect(() =>
      conversationInitiationClientDataConversationConfigOverrideTtsSupportedVoicesItemRequest.jsonOrThrow(
        value,
      ),
    ).toThrow();
  });
});
