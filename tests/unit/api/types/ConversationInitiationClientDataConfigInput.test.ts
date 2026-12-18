import { describe, it, expect } from '@jest/globals';
import {
  conversationInitiationClientDataConfigInput,
  conversationInitiationClientDataConfigInputRequest,
  conversationInitiationClientDataConfigInputResponse,
} from '../../../../src/api/types/ConversationInitiationClientDataConfigInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationInitiationClientDataConfigInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      conversationConfigOverride: {
        asr: { keywords: true },
        turn: { noisyEnvironmentMessage: true },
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
        agent: { firstMessage: true, language: true, maxConversationDurationMessage: true },
      },
      customLlmExtraBody: true,
      enableConversationInitiationClientDataFromWebhook: true,
      enableStartingWorkflowNodeIdFromClient: true,
      enableProcedureIdsFromClient: true,
    } as never;
    const wire = conversationInitiationClientDataConfigInputRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationConfigOverride', () => {
    const value = {
      customLlmExtraBody: true,
      enableConversationInitiationClientDataFromWebhook: true,
      enableStartingWorkflowNodeIdFromClient: true,
      enableProcedureIdsFromClient: true,
    } as never;
    const wire = conversationInitiationClientDataConfigInputRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit customLlmExtraBody', () => {
    const value = {
      conversationConfigOverride: {
        asr: { keywords: true },
        turn: { noisyEnvironmentMessage: true },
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
        agent: { firstMessage: true, language: true, maxConversationDurationMessage: true },
      },
      enableConversationInitiationClientDataFromWebhook: true,
      enableStartingWorkflowNodeIdFromClient: true,
      enableProcedureIdsFromClient: true,
    } as never;
    const wire = conversationInitiationClientDataConfigInputRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableConversationInitiationClientDataFromWebhook', () => {
    const value = {
      conversationConfigOverride: {
        asr: { keywords: true },
        turn: { noisyEnvironmentMessage: true },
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
        agent: { firstMessage: true, language: true, maxConversationDurationMessage: true },
      },
      customLlmExtraBody: true,
      enableStartingWorkflowNodeIdFromClient: true,
      enableProcedureIdsFromClient: true,
    } as never;
    const wire = conversationInitiationClientDataConfigInputRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableStartingWorkflowNodeIdFromClient', () => {
    const value = {
      conversationConfigOverride: {
        asr: { keywords: true },
        turn: { noisyEnvironmentMessage: true },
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
        agent: { firstMessage: true, language: true, maxConversationDurationMessage: true },
      },
      customLlmExtraBody: true,
      enableConversationInitiationClientDataFromWebhook: true,
      enableProcedureIdsFromClient: true,
    } as never;
    const wire = conversationInitiationClientDataConfigInputRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableProcedureIdsFromClient', () => {
    const value = {
      conversationConfigOverride: {
        asr: { keywords: true },
        turn: { noisyEnvironmentMessage: true },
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
        agent: { firstMessage: true, language: true, maxConversationDurationMessage: true },
      },
      customLlmExtraBody: true,
      enableConversationInitiationClientDataFromWebhook: true,
      enableStartingWorkflowNodeIdFromClient: true,
    } as never;
    const wire = conversationInitiationClientDataConfigInputRequest.jsonOrThrow(value);
    const roundTripped = conversationInitiationClientDataConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
