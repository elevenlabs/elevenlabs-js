import { describe, it, expect } from '@jest/globals';
import {
  workflowOverrideAgentNodeModelInput,
  workflowOverrideAgentNodeModelInputRequest,
  workflowOverrideAgentNodeModelInputResponse,
} from '../../../../src/api/types/WorkflowOverrideAgentNodeModelInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowOverrideAgentNodeModelInput', () => {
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
      entryBehavior: 'generate_immediately',
      allowInterruptionsOnEntry: true,
    } as never;
    const wire = workflowOverrideAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowOverrideAgentNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit label', () => {
    const value = {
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
      entryBehavior: 'generate_immediately',
      allowInterruptionsOnEntry: true,
    } as never;
    const wire = workflowOverrideAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowOverrideAgentNodeModelInputResponse.parseOrThrow(wire);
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
      entryBehavior: 'generate_immediately',
      allowInterruptionsOnEntry: true,
    } as never;
    const wire = workflowOverrideAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowOverrideAgentNodeModelInputResponse.parseOrThrow(wire);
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
      entryBehavior: 'generate_immediately',
      allowInterruptionsOnEntry: true,
    } as never;
    const wire = workflowOverrideAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowOverrideAgentNodeModelInputResponse.parseOrThrow(wire);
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
      entryBehavior: 'generate_immediately',
      allowInterruptionsOnEntry: true,
    } as never;
    const wire = workflowOverrideAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowOverrideAgentNodeModelInputResponse.parseOrThrow(wire);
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
      entryBehavior: 'generate_immediately',
      allowInterruptionsOnEntry: true,
    } as never;
    const wire = workflowOverrideAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowOverrideAgentNodeModelInputResponse.parseOrThrow(wire);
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
      entryBehavior: 'generate_immediately',
      allowInterruptionsOnEntry: true,
    } as never;
    const wire = workflowOverrideAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowOverrideAgentNodeModelInputResponse.parseOrThrow(wire);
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
      entryBehavior: 'generate_immediately',
      allowInterruptionsOnEntry: true,
    } as never;
    const wire = workflowOverrideAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowOverrideAgentNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit entryBehavior', () => {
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
      allowInterruptionsOnEntry: true,
    } as never;
    const wire = workflowOverrideAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowOverrideAgentNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit allowInterruptionsOnEntry', () => {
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
      entryBehavior: 'generate_immediately',
    } as never;
    const wire = workflowOverrideAgentNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowOverrideAgentNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
