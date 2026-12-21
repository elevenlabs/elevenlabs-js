import { describe, it, expect } from '@jest/globals';
import {
  conversationInitiationClientDataConversationConfigOverride,
  conversationInitiationClientDataConversationConfigOverrideRequest,
  conversationInitiationClientDataConversationConfigOverrideResponse,
} from '../../../../src/api/types/ConversationInitiationClientDataConversationConfigOverride';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationInitiationClientDataConversationConfigOverride', () => {
  it('round-trips fully populated', () => {
    const value = {
      asr: { keywords: ['test-value'] },
      turn: {
        softTimeoutConfig: { message: 'test-value', additionalSoftTimeoutMessages: ['test-value'] },
        noisyEnvironmentMessage: 'test-value',
      },
      tts: {
        modelId: 'eleven_turbo_v2',
        voiceId: 'test-value',
        supportedVoices: [
          {
            label: 'test-value',
            voiceId: 'test-value',
            description: 'test-value',
            language: 'test-value',
            stability: 0,
            speed: 0.7,
            similarityBoost: 0,
            cloneStrength: 0,
            gainDb: -12,
          },
        ],
        stability: 1,
        speed: 1,
        similarityBoost: 1,
        cloneStrength: 1,
        gainDb: 1,
        pronunciationDictionaryLocators: [
          { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
        ],
      },
      conversation: { textOnly: true, maxDurationSeconds: 1 },
      agent: {
        firstMessage: 'test-value',
        language: 'test-value',
        maxConversationDurationMessage: 'test-value',
        prompt: {
          prompt: 'test-value',
          toolIds: ['test-value'],
          toolIdsStrict: true,
          nativeMcpServerIds: ['test-value'],
        },
      },
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideRequest.jsonOrThrow(value);
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit asr', () => {
    const value = {
      turn: {
        softTimeoutConfig: { message: 'test-value', additionalSoftTimeoutMessages: ['test-value'] },
        noisyEnvironmentMessage: 'test-value',
      },
      tts: {
        modelId: 'eleven_turbo_v2',
        voiceId: 'test-value',
        supportedVoices: [
          {
            label: 'test-value',
            voiceId: 'test-value',
            description: 'test-value',
            language: 'test-value',
            stability: 0,
            speed: 0.7,
            similarityBoost: 0,
            cloneStrength: 0,
            gainDb: -12,
          },
        ],
        stability: 1,
        speed: 1,
        similarityBoost: 1,
        cloneStrength: 1,
        gainDb: 1,
        pronunciationDictionaryLocators: [
          { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
        ],
      },
      conversation: { textOnly: true, maxDurationSeconds: 1 },
      agent: {
        firstMessage: 'test-value',
        language: 'test-value',
        maxConversationDurationMessage: 'test-value',
        prompt: {
          prompt: 'test-value',
          toolIds: ['test-value'],
          toolIdsStrict: true,
          nativeMcpServerIds: ['test-value'],
        },
      },
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideRequest.jsonOrThrow(value);
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit turn', () => {
    const value = {
      asr: { keywords: ['test-value'] },
      tts: {
        modelId: 'eleven_turbo_v2',
        voiceId: 'test-value',
        supportedVoices: [
          {
            label: 'test-value',
            voiceId: 'test-value',
            description: 'test-value',
            language: 'test-value',
            stability: 0,
            speed: 0.7,
            similarityBoost: 0,
            cloneStrength: 0,
            gainDb: -12,
          },
        ],
        stability: 1,
        speed: 1,
        similarityBoost: 1,
        cloneStrength: 1,
        gainDb: 1,
        pronunciationDictionaryLocators: [
          { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
        ],
      },
      conversation: { textOnly: true, maxDurationSeconds: 1 },
      agent: {
        firstMessage: 'test-value',
        language: 'test-value',
        maxConversationDurationMessage: 'test-value',
        prompt: {
          prompt: 'test-value',
          toolIds: ['test-value'],
          toolIdsStrict: true,
          nativeMcpServerIds: ['test-value'],
        },
      },
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideRequest.jsonOrThrow(value);
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tts', () => {
    const value = {
      asr: { keywords: ['test-value'] },
      turn: {
        softTimeoutConfig: { message: 'test-value', additionalSoftTimeoutMessages: ['test-value'] },
        noisyEnvironmentMessage: 'test-value',
      },
      conversation: { textOnly: true, maxDurationSeconds: 1 },
      agent: {
        firstMessage: 'test-value',
        language: 'test-value',
        maxConversationDurationMessage: 'test-value',
        prompt: {
          prompt: 'test-value',
          toolIds: ['test-value'],
          toolIdsStrict: true,
          nativeMcpServerIds: ['test-value'],
        },
      },
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideRequest.jsonOrThrow(value);
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversation', () => {
    const value = {
      asr: { keywords: ['test-value'] },
      turn: {
        softTimeoutConfig: { message: 'test-value', additionalSoftTimeoutMessages: ['test-value'] },
        noisyEnvironmentMessage: 'test-value',
      },
      tts: {
        modelId: 'eleven_turbo_v2',
        voiceId: 'test-value',
        supportedVoices: [
          {
            label: 'test-value',
            voiceId: 'test-value',
            description: 'test-value',
            language: 'test-value',
            stability: 0,
            speed: 0.7,
            similarityBoost: 0,
            cloneStrength: 0,
            gainDb: -12,
          },
        ],
        stability: 1,
        speed: 1,
        similarityBoost: 1,
        cloneStrength: 1,
        gainDb: 1,
        pronunciationDictionaryLocators: [
          { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
        ],
      },
      agent: {
        firstMessage: 'test-value',
        language: 'test-value',
        maxConversationDurationMessage: 'test-value',
        prompt: {
          prompt: 'test-value',
          toolIds: ['test-value'],
          toolIdsStrict: true,
          nativeMcpServerIds: ['test-value'],
        },
      },
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideRequest.jsonOrThrow(value);
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agent', () => {
    const value = {
      asr: { keywords: ['test-value'] },
      turn: {
        softTimeoutConfig: { message: 'test-value', additionalSoftTimeoutMessages: ['test-value'] },
        noisyEnvironmentMessage: 'test-value',
      },
      tts: {
        modelId: 'eleven_turbo_v2',
        voiceId: 'test-value',
        supportedVoices: [
          {
            label: 'test-value',
            voiceId: 'test-value',
            description: 'test-value',
            language: 'test-value',
            stability: 0,
            speed: 0.7,
            similarityBoost: 0,
            cloneStrength: 0,
            gainDb: -12,
          },
        ],
        stability: 1,
        speed: 1,
        similarityBoost: 1,
        cloneStrength: 1,
        gainDb: 1,
        pronunciationDictionaryLocators: [
          { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
        ],
      },
      conversation: { textOnly: true, maxDurationSeconds: 1 },
    } as never;
    const wire =
      conversationInitiationClientDataConversationConfigOverrideRequest.jsonOrThrow(value);
    const roundTripped =
      conversationInitiationClientDataConversationConfigOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
