import { describe, it, expect } from '@jest/globals';
import {
  conversationConfigClientOverrideConfigOutput,
  conversationConfigClientOverrideConfigOutputRequest,
  conversationConfigClientOverrideConfigOutputResponse,
} from '../../../../src/api/types/ConversationConfigClientOverrideConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationConfigClientOverrideConfigOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      asr: { keywords: true },
      turn: {
        softTimeoutConfig: { message: true, additionalSoftTimeoutMessages: true },
        noisyEnvironmentMessage: true,
      },
      tts: {
        modelId: true,
        voiceId: true,
        supportedVoices: true,
        stability: true,
        speed: true,
        similarityBoost: true,
        cloneStrength: true,
        gainDb: true,
        pronunciationDictionaryLocators: true,
      },
      conversation: { textOnly: true, maxDurationSeconds: true },
      agent: {
        firstMessage: true,
        language: true,
        maxConversationDurationMessage: true,
        prompt: {
          prompt: true,
          llm: true,
          reasoningEffort: true,
          toolIds: true,
          toolIdsStrict: true,
          nativeMcpServerIds: true,
          knowledgeBase: true,
        },
      },
    } as never;
    const wire = conversationConfigClientOverrideConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = conversationConfigClientOverrideConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit asr', () => {
    const value = {
      turn: {
        softTimeoutConfig: { message: true, additionalSoftTimeoutMessages: true },
        noisyEnvironmentMessage: true,
      },
      tts: {
        modelId: true,
        voiceId: true,
        supportedVoices: true,
        stability: true,
        speed: true,
        similarityBoost: true,
        cloneStrength: true,
        gainDb: true,
        pronunciationDictionaryLocators: true,
      },
      conversation: { textOnly: true, maxDurationSeconds: true },
      agent: {
        firstMessage: true,
        language: true,
        maxConversationDurationMessage: true,
        prompt: {
          prompt: true,
          llm: true,
          reasoningEffort: true,
          toolIds: true,
          toolIdsStrict: true,
          nativeMcpServerIds: true,
          knowledgeBase: true,
        },
      },
    } as never;
    const wire = conversationConfigClientOverrideConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = conversationConfigClientOverrideConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit turn', () => {
    const value = {
      asr: { keywords: true },
      tts: {
        modelId: true,
        voiceId: true,
        supportedVoices: true,
        stability: true,
        speed: true,
        similarityBoost: true,
        cloneStrength: true,
        gainDb: true,
        pronunciationDictionaryLocators: true,
      },
      conversation: { textOnly: true, maxDurationSeconds: true },
      agent: {
        firstMessage: true,
        language: true,
        maxConversationDurationMessage: true,
        prompt: {
          prompt: true,
          llm: true,
          reasoningEffort: true,
          toolIds: true,
          toolIdsStrict: true,
          nativeMcpServerIds: true,
          knowledgeBase: true,
        },
      },
    } as never;
    const wire = conversationConfigClientOverrideConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = conversationConfigClientOverrideConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tts', () => {
    const value = {
      asr: { keywords: true },
      turn: {
        softTimeoutConfig: { message: true, additionalSoftTimeoutMessages: true },
        noisyEnvironmentMessage: true,
      },
      conversation: { textOnly: true, maxDurationSeconds: true },
      agent: {
        firstMessage: true,
        language: true,
        maxConversationDurationMessage: true,
        prompt: {
          prompt: true,
          llm: true,
          reasoningEffort: true,
          toolIds: true,
          toolIdsStrict: true,
          nativeMcpServerIds: true,
          knowledgeBase: true,
        },
      },
    } as never;
    const wire = conversationConfigClientOverrideConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = conversationConfigClientOverrideConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversation', () => {
    const value = {
      asr: { keywords: true },
      turn: {
        softTimeoutConfig: { message: true, additionalSoftTimeoutMessages: true },
        noisyEnvironmentMessage: true,
      },
      tts: {
        modelId: true,
        voiceId: true,
        supportedVoices: true,
        stability: true,
        speed: true,
        similarityBoost: true,
        cloneStrength: true,
        gainDb: true,
        pronunciationDictionaryLocators: true,
      },
      agent: {
        firstMessage: true,
        language: true,
        maxConversationDurationMessage: true,
        prompt: {
          prompt: true,
          llm: true,
          reasoningEffort: true,
          toolIds: true,
          toolIdsStrict: true,
          nativeMcpServerIds: true,
          knowledgeBase: true,
        },
      },
    } as never;
    const wire = conversationConfigClientOverrideConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = conversationConfigClientOverrideConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit agent', () => {
    const value = {
      asr: { keywords: true },
      turn: {
        softTimeoutConfig: { message: true, additionalSoftTimeoutMessages: true },
        noisyEnvironmentMessage: true,
      },
      tts: {
        modelId: true,
        voiceId: true,
        supportedVoices: true,
        stability: true,
        speed: true,
        similarityBoost: true,
        cloneStrength: true,
        gainDb: true,
        pronunciationDictionaryLocators: true,
      },
      conversation: { textOnly: true, maxDurationSeconds: true },
    } as never;
    const wire = conversationConfigClientOverrideConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = conversationConfigClientOverrideConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
