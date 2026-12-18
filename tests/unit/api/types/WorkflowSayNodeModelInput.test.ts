import { describe, it, expect } from '@jest/globals';
import {
  workflowSayNodeModelInput,
  workflowSayNodeModelInputRequest,
  workflowSayNodeModelInputResponse,
} from '../../../../src/api/types/WorkflowSayNodeModelInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowSayNodeModelInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      conversationConfig: {
        asr: { keywords: ['test-value'] },
        turn: {
          turnTimeout: 1,
          initialWaitTime: 1,
          silenceEndCallTimeout: 1,
          speculativeTurn: true,
          retranscribeOnTurnTimeout: true,
          interruptionIgnoreTerms: ['test-value'],
          interruptionIgnoreTermLanguages: ['test-value'],
          mergeWithDefaultIgnoreTerms: true,
          transcribeOnDisabledInterruptions: true,
          noisyEnvironmentMessage: 'test-value',
        },
        tts: {
          voiceId: 'test-value',
          expressiveMode: true,
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
          enablePhonemeTags: true,
        },
        conversation: {
          textOnly: true,
          maxDurationSeconds: 1,
          monitoringEnabled: true,
          sourceAttribution: true,
        },
        languagePresets: { key: { overrides: {} } },
        vad: {},
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          hinglishMode: true,
          disableFirstMessageInterruptions: true,
          maxConversationDurationMessage: 'test-value',
        },
      },
      additionalPrompt: 'test-value',
      additionalKnowledgeBase: [
        { type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' },
      ],
      additionalToolIds: ['test-value'],
      message: { text: 'test-value', type: 'literal' },
      waitForSpeechCompletion: true,
      waitForUserResponse: true,
    } as never;
    const wire = workflowSayNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowSayNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit position', () => {
    const value = {
      label: 'test-value',
      edgeOrder: ['test-value'],
      conversationConfig: {
        asr: { keywords: ['test-value'] },
        turn: {
          turnTimeout: 1,
          initialWaitTime: 1,
          silenceEndCallTimeout: 1,
          speculativeTurn: true,
          retranscribeOnTurnTimeout: true,
          interruptionIgnoreTerms: ['test-value'],
          interruptionIgnoreTermLanguages: ['test-value'],
          mergeWithDefaultIgnoreTerms: true,
          transcribeOnDisabledInterruptions: true,
          noisyEnvironmentMessage: 'test-value',
        },
        tts: {
          voiceId: 'test-value',
          expressiveMode: true,
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
          enablePhonemeTags: true,
        },
        conversation: {
          textOnly: true,
          maxDurationSeconds: 1,
          monitoringEnabled: true,
          sourceAttribution: true,
        },
        languagePresets: { key: { overrides: {} } },
        vad: {},
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          hinglishMode: true,
          disableFirstMessageInterruptions: true,
          maxConversationDurationMessage: 'test-value',
        },
      },
      additionalPrompt: 'test-value',
      additionalKnowledgeBase: [
        { type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' },
      ],
      additionalToolIds: ['test-value'],
      message: { text: 'test-value', type: 'literal' },
      waitForSpeechCompletion: true,
      waitForUserResponse: true,
    } as never;
    const wire = workflowSayNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowSayNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit edgeOrder', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      conversationConfig: {
        asr: { keywords: ['test-value'] },
        turn: {
          turnTimeout: 1,
          initialWaitTime: 1,
          silenceEndCallTimeout: 1,
          speculativeTurn: true,
          retranscribeOnTurnTimeout: true,
          interruptionIgnoreTerms: ['test-value'],
          interruptionIgnoreTermLanguages: ['test-value'],
          mergeWithDefaultIgnoreTerms: true,
          transcribeOnDisabledInterruptions: true,
          noisyEnvironmentMessage: 'test-value',
        },
        tts: {
          voiceId: 'test-value',
          expressiveMode: true,
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
          enablePhonemeTags: true,
        },
        conversation: {
          textOnly: true,
          maxDurationSeconds: 1,
          monitoringEnabled: true,
          sourceAttribution: true,
        },
        languagePresets: { key: { overrides: {} } },
        vad: {},
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          hinglishMode: true,
          disableFirstMessageInterruptions: true,
          maxConversationDurationMessage: 'test-value',
        },
      },
      additionalPrompt: 'test-value',
      additionalKnowledgeBase: [
        { type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' },
      ],
      additionalToolIds: ['test-value'],
      message: { text: 'test-value', type: 'literal' },
      waitForSpeechCompletion: true,
      waitForUserResponse: true,
    } as never;
    const wire = workflowSayNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowSayNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversationConfig', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      additionalPrompt: 'test-value',
      additionalKnowledgeBase: [
        { type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' },
      ],
      additionalToolIds: ['test-value'],
      message: { text: 'test-value', type: 'literal' },
      waitForSpeechCompletion: true,
      waitForUserResponse: true,
    } as never;
    const wire = workflowSayNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowSayNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit additionalPrompt', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      conversationConfig: {
        asr: { keywords: ['test-value'] },
        turn: {
          turnTimeout: 1,
          initialWaitTime: 1,
          silenceEndCallTimeout: 1,
          speculativeTurn: true,
          retranscribeOnTurnTimeout: true,
          interruptionIgnoreTerms: ['test-value'],
          interruptionIgnoreTermLanguages: ['test-value'],
          mergeWithDefaultIgnoreTerms: true,
          transcribeOnDisabledInterruptions: true,
          noisyEnvironmentMessage: 'test-value',
        },
        tts: {
          voiceId: 'test-value',
          expressiveMode: true,
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
          enablePhonemeTags: true,
        },
        conversation: {
          textOnly: true,
          maxDurationSeconds: 1,
          monitoringEnabled: true,
          sourceAttribution: true,
        },
        languagePresets: { key: { overrides: {} } },
        vad: {},
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          hinglishMode: true,
          disableFirstMessageInterruptions: true,
          maxConversationDurationMessage: 'test-value',
        },
      },
      additionalKnowledgeBase: [
        { type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' },
      ],
      additionalToolIds: ['test-value'],
      message: { text: 'test-value', type: 'literal' },
      waitForSpeechCompletion: true,
      waitForUserResponse: true,
    } as never;
    const wire = workflowSayNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowSayNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit additionalKnowledgeBase', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      conversationConfig: {
        asr: { keywords: ['test-value'] },
        turn: {
          turnTimeout: 1,
          initialWaitTime: 1,
          silenceEndCallTimeout: 1,
          speculativeTurn: true,
          retranscribeOnTurnTimeout: true,
          interruptionIgnoreTerms: ['test-value'],
          interruptionIgnoreTermLanguages: ['test-value'],
          mergeWithDefaultIgnoreTerms: true,
          transcribeOnDisabledInterruptions: true,
          noisyEnvironmentMessage: 'test-value',
        },
        tts: {
          voiceId: 'test-value',
          expressiveMode: true,
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
          enablePhonemeTags: true,
        },
        conversation: {
          textOnly: true,
          maxDurationSeconds: 1,
          monitoringEnabled: true,
          sourceAttribution: true,
        },
        languagePresets: { key: { overrides: {} } },
        vad: {},
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          hinglishMode: true,
          disableFirstMessageInterruptions: true,
          maxConversationDurationMessage: 'test-value',
        },
      },
      additionalPrompt: 'test-value',
      additionalToolIds: ['test-value'],
      message: { text: 'test-value', type: 'literal' },
      waitForSpeechCompletion: true,
      waitForUserResponse: true,
    } as never;
    const wire = workflowSayNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowSayNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit additionalToolIds', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      conversationConfig: {
        asr: { keywords: ['test-value'] },
        turn: {
          turnTimeout: 1,
          initialWaitTime: 1,
          silenceEndCallTimeout: 1,
          speculativeTurn: true,
          retranscribeOnTurnTimeout: true,
          interruptionIgnoreTerms: ['test-value'],
          interruptionIgnoreTermLanguages: ['test-value'],
          mergeWithDefaultIgnoreTerms: true,
          transcribeOnDisabledInterruptions: true,
          noisyEnvironmentMessage: 'test-value',
        },
        tts: {
          voiceId: 'test-value',
          expressiveMode: true,
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
          enablePhonemeTags: true,
        },
        conversation: {
          textOnly: true,
          maxDurationSeconds: 1,
          monitoringEnabled: true,
          sourceAttribution: true,
        },
        languagePresets: { key: { overrides: {} } },
        vad: {},
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          hinglishMode: true,
          disableFirstMessageInterruptions: true,
          maxConversationDurationMessage: 'test-value',
        },
      },
      additionalPrompt: 'test-value',
      additionalKnowledgeBase: [
        { type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' },
      ],
      message: { text: 'test-value', type: 'literal' },
      waitForSpeechCompletion: true,
      waitForUserResponse: true,
    } as never;
    const wire = workflowSayNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowSayNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit waitForSpeechCompletion', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      conversationConfig: {
        asr: { keywords: ['test-value'] },
        turn: {
          turnTimeout: 1,
          initialWaitTime: 1,
          silenceEndCallTimeout: 1,
          speculativeTurn: true,
          retranscribeOnTurnTimeout: true,
          interruptionIgnoreTerms: ['test-value'],
          interruptionIgnoreTermLanguages: ['test-value'],
          mergeWithDefaultIgnoreTerms: true,
          transcribeOnDisabledInterruptions: true,
          noisyEnvironmentMessage: 'test-value',
        },
        tts: {
          voiceId: 'test-value',
          expressiveMode: true,
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
          enablePhonemeTags: true,
        },
        conversation: {
          textOnly: true,
          maxDurationSeconds: 1,
          monitoringEnabled: true,
          sourceAttribution: true,
        },
        languagePresets: { key: { overrides: {} } },
        vad: {},
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          hinglishMode: true,
          disableFirstMessageInterruptions: true,
          maxConversationDurationMessage: 'test-value',
        },
      },
      additionalPrompt: 'test-value',
      additionalKnowledgeBase: [
        { type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' },
      ],
      additionalToolIds: ['test-value'],
      message: { text: 'test-value', type: 'literal' },
      waitForUserResponse: true,
    } as never;
    const wire = workflowSayNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowSayNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit waitForUserResponse', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      conversationConfig: {
        asr: { keywords: ['test-value'] },
        turn: {
          turnTimeout: 1,
          initialWaitTime: 1,
          silenceEndCallTimeout: 1,
          speculativeTurn: true,
          retranscribeOnTurnTimeout: true,
          interruptionIgnoreTerms: ['test-value'],
          interruptionIgnoreTermLanguages: ['test-value'],
          mergeWithDefaultIgnoreTerms: true,
          transcribeOnDisabledInterruptions: true,
          noisyEnvironmentMessage: 'test-value',
        },
        tts: {
          voiceId: 'test-value',
          expressiveMode: true,
          stability: 1,
          speed: 1,
          similarityBoost: 1,
          cloneStrength: 1,
          gainDb: 1,
          enablePhonemeTags: true,
        },
        conversation: {
          textOnly: true,
          maxDurationSeconds: 1,
          monitoringEnabled: true,
          sourceAttribution: true,
        },
        languagePresets: { key: { overrides: {} } },
        vad: {},
        agent: {
          firstMessage: 'test-value',
          language: 'test-value',
          hinglishMode: true,
          disableFirstMessageInterruptions: true,
          maxConversationDurationMessage: 'test-value',
        },
      },
      additionalPrompt: 'test-value',
      additionalKnowledgeBase: [
        { type: 'file', name: 'test-value', id: 'test-value', usageMode: 'prompt' },
      ],
      additionalToolIds: ['test-value'],
      message: { text: 'test-value', type: 'literal' },
      waitForSpeechCompletion: true,
    } as never;
    const wire = workflowSayNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowSayNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
