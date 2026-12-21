import { describe, it, expect } from '@jest/globals';
import {
  turnConfig,
  turnConfigRequest,
  turnConfigResponse,
} from '../../../../src/api/types/TurnConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TurnConfig', () => {
  it('round-trips fully populated', () => {
    const value = {
      turnTimeout: 1,
      initialWaitTime: 1,
      silenceEndCallTimeout: 1,
      turnEagerness: 'patient',
      spellingPatience: 'auto',
      speculativeTurn: true,
      retranscribeOnTurnTimeout: true,
      turnModel: 'turn_v2',
      interruptionIgnoreTerms: ['test-value'],
      interruptionIgnoreTermLanguages: ['test-value'],
      mergeWithDefaultIgnoreTerms: true,
      transcribeOnDisabledInterruptions: true,
      softTimeoutConfig: {
        timeoutSeconds: 1,
        message: 'test-value',
        additionalSoftTimeoutMessages: ['test-value'],
        useLlmGeneratedMessage: true,
        randomizeFillers: true,
        maxSoftTimeoutsPerGeneration: 1,
        pauseAfterFiller: true,
        llmGeneratedMessagePromptOverride: 'test-value',
        disableUntilFirstUserMessage: true,
      },
      noisyEnvironmentDetection: true,
      noisyEnvironmentMessage: 'test-value',
    } as never;
    const wire = turnConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit turnTimeout', () => {
    const value = {
      initialWaitTime: 1,
      silenceEndCallTimeout: 1,
      turnEagerness: 'patient',
      spellingPatience: 'auto',
      speculativeTurn: true,
      retranscribeOnTurnTimeout: true,
      turnModel: 'turn_v2',
      interruptionIgnoreTerms: ['test-value'],
      interruptionIgnoreTermLanguages: ['test-value'],
      mergeWithDefaultIgnoreTerms: true,
      transcribeOnDisabledInterruptions: true,
      softTimeoutConfig: {
        timeoutSeconds: 1,
        message: 'test-value',
        additionalSoftTimeoutMessages: ['test-value'],
        useLlmGeneratedMessage: true,
        randomizeFillers: true,
        maxSoftTimeoutsPerGeneration: 1,
        pauseAfterFiller: true,
        llmGeneratedMessagePromptOverride: 'test-value',
        disableUntilFirstUserMessage: true,
      },
      noisyEnvironmentDetection: true,
      noisyEnvironmentMessage: 'test-value',
    } as never;
    const wire = turnConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit initialWaitTime', () => {
    const value = {
      turnTimeout: 1,
      silenceEndCallTimeout: 1,
      turnEagerness: 'patient',
      spellingPatience: 'auto',
      speculativeTurn: true,
      retranscribeOnTurnTimeout: true,
      turnModel: 'turn_v2',
      interruptionIgnoreTerms: ['test-value'],
      interruptionIgnoreTermLanguages: ['test-value'],
      mergeWithDefaultIgnoreTerms: true,
      transcribeOnDisabledInterruptions: true,
      softTimeoutConfig: {
        timeoutSeconds: 1,
        message: 'test-value',
        additionalSoftTimeoutMessages: ['test-value'],
        useLlmGeneratedMessage: true,
        randomizeFillers: true,
        maxSoftTimeoutsPerGeneration: 1,
        pauseAfterFiller: true,
        llmGeneratedMessagePromptOverride: 'test-value',
        disableUntilFirstUserMessage: true,
      },
      noisyEnvironmentDetection: true,
      noisyEnvironmentMessage: 'test-value',
    } as never;
    const wire = turnConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit silenceEndCallTimeout', () => {
    const value = {
      turnTimeout: 1,
      initialWaitTime: 1,
      turnEagerness: 'patient',
      spellingPatience: 'auto',
      speculativeTurn: true,
      retranscribeOnTurnTimeout: true,
      turnModel: 'turn_v2',
      interruptionIgnoreTerms: ['test-value'],
      interruptionIgnoreTermLanguages: ['test-value'],
      mergeWithDefaultIgnoreTerms: true,
      transcribeOnDisabledInterruptions: true,
      softTimeoutConfig: {
        timeoutSeconds: 1,
        message: 'test-value',
        additionalSoftTimeoutMessages: ['test-value'],
        useLlmGeneratedMessage: true,
        randomizeFillers: true,
        maxSoftTimeoutsPerGeneration: 1,
        pauseAfterFiller: true,
        llmGeneratedMessagePromptOverride: 'test-value',
        disableUntilFirstUserMessage: true,
      },
      noisyEnvironmentDetection: true,
      noisyEnvironmentMessage: 'test-value',
    } as never;
    const wire = turnConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit turnEagerness', () => {
    const value = {
      turnTimeout: 1,
      initialWaitTime: 1,
      silenceEndCallTimeout: 1,
      spellingPatience: 'auto',
      speculativeTurn: true,
      retranscribeOnTurnTimeout: true,
      turnModel: 'turn_v2',
      interruptionIgnoreTerms: ['test-value'],
      interruptionIgnoreTermLanguages: ['test-value'],
      mergeWithDefaultIgnoreTerms: true,
      transcribeOnDisabledInterruptions: true,
      softTimeoutConfig: {
        timeoutSeconds: 1,
        message: 'test-value',
        additionalSoftTimeoutMessages: ['test-value'],
        useLlmGeneratedMessage: true,
        randomizeFillers: true,
        maxSoftTimeoutsPerGeneration: 1,
        pauseAfterFiller: true,
        llmGeneratedMessagePromptOverride: 'test-value',
        disableUntilFirstUserMessage: true,
      },
      noisyEnvironmentDetection: true,
      noisyEnvironmentMessage: 'test-value',
    } as never;
    const wire = turnConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit spellingPatience', () => {
    const value = {
      turnTimeout: 1,
      initialWaitTime: 1,
      silenceEndCallTimeout: 1,
      turnEagerness: 'patient',
      speculativeTurn: true,
      retranscribeOnTurnTimeout: true,
      turnModel: 'turn_v2',
      interruptionIgnoreTerms: ['test-value'],
      interruptionIgnoreTermLanguages: ['test-value'],
      mergeWithDefaultIgnoreTerms: true,
      transcribeOnDisabledInterruptions: true,
      softTimeoutConfig: {
        timeoutSeconds: 1,
        message: 'test-value',
        additionalSoftTimeoutMessages: ['test-value'],
        useLlmGeneratedMessage: true,
        randomizeFillers: true,
        maxSoftTimeoutsPerGeneration: 1,
        pauseAfterFiller: true,
        llmGeneratedMessagePromptOverride: 'test-value',
        disableUntilFirstUserMessage: true,
      },
      noisyEnvironmentDetection: true,
      noisyEnvironmentMessage: 'test-value',
    } as never;
    const wire = turnConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit speculativeTurn', () => {
    const value = {
      turnTimeout: 1,
      initialWaitTime: 1,
      silenceEndCallTimeout: 1,
      turnEagerness: 'patient',
      spellingPatience: 'auto',
      retranscribeOnTurnTimeout: true,
      turnModel: 'turn_v2',
      interruptionIgnoreTerms: ['test-value'],
      interruptionIgnoreTermLanguages: ['test-value'],
      mergeWithDefaultIgnoreTerms: true,
      transcribeOnDisabledInterruptions: true,
      softTimeoutConfig: {
        timeoutSeconds: 1,
        message: 'test-value',
        additionalSoftTimeoutMessages: ['test-value'],
        useLlmGeneratedMessage: true,
        randomizeFillers: true,
        maxSoftTimeoutsPerGeneration: 1,
        pauseAfterFiller: true,
        llmGeneratedMessagePromptOverride: 'test-value',
        disableUntilFirstUserMessage: true,
      },
      noisyEnvironmentDetection: true,
      noisyEnvironmentMessage: 'test-value',
    } as never;
    const wire = turnConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit retranscribeOnTurnTimeout', () => {
    const value = {
      turnTimeout: 1,
      initialWaitTime: 1,
      silenceEndCallTimeout: 1,
      turnEagerness: 'patient',
      spellingPatience: 'auto',
      speculativeTurn: true,
      turnModel: 'turn_v2',
      interruptionIgnoreTerms: ['test-value'],
      interruptionIgnoreTermLanguages: ['test-value'],
      mergeWithDefaultIgnoreTerms: true,
      transcribeOnDisabledInterruptions: true,
      softTimeoutConfig: {
        timeoutSeconds: 1,
        message: 'test-value',
        additionalSoftTimeoutMessages: ['test-value'],
        useLlmGeneratedMessage: true,
        randomizeFillers: true,
        maxSoftTimeoutsPerGeneration: 1,
        pauseAfterFiller: true,
        llmGeneratedMessagePromptOverride: 'test-value',
        disableUntilFirstUserMessage: true,
      },
      noisyEnvironmentDetection: true,
      noisyEnvironmentMessage: 'test-value',
    } as never;
    const wire = turnConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit turnModel', () => {
    const value = {
      turnTimeout: 1,
      initialWaitTime: 1,
      silenceEndCallTimeout: 1,
      turnEagerness: 'patient',
      spellingPatience: 'auto',
      speculativeTurn: true,
      retranscribeOnTurnTimeout: true,
      interruptionIgnoreTerms: ['test-value'],
      interruptionIgnoreTermLanguages: ['test-value'],
      mergeWithDefaultIgnoreTerms: true,
      transcribeOnDisabledInterruptions: true,
      softTimeoutConfig: {
        timeoutSeconds: 1,
        message: 'test-value',
        additionalSoftTimeoutMessages: ['test-value'],
        useLlmGeneratedMessage: true,
        randomizeFillers: true,
        maxSoftTimeoutsPerGeneration: 1,
        pauseAfterFiller: true,
        llmGeneratedMessagePromptOverride: 'test-value',
        disableUntilFirstUserMessage: true,
      },
      noisyEnvironmentDetection: true,
      noisyEnvironmentMessage: 'test-value',
    } as never;
    const wire = turnConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit interruptionIgnoreTerms', () => {
    const value = {
      turnTimeout: 1,
      initialWaitTime: 1,
      silenceEndCallTimeout: 1,
      turnEagerness: 'patient',
      spellingPatience: 'auto',
      speculativeTurn: true,
      retranscribeOnTurnTimeout: true,
      turnModel: 'turn_v2',
      interruptionIgnoreTermLanguages: ['test-value'],
      mergeWithDefaultIgnoreTerms: true,
      transcribeOnDisabledInterruptions: true,
      softTimeoutConfig: {
        timeoutSeconds: 1,
        message: 'test-value',
        additionalSoftTimeoutMessages: ['test-value'],
        useLlmGeneratedMessage: true,
        randomizeFillers: true,
        maxSoftTimeoutsPerGeneration: 1,
        pauseAfterFiller: true,
        llmGeneratedMessagePromptOverride: 'test-value',
        disableUntilFirstUserMessage: true,
      },
      noisyEnvironmentDetection: true,
      noisyEnvironmentMessage: 'test-value',
    } as never;
    const wire = turnConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit interruptionIgnoreTermLanguages', () => {
    const value = {
      turnTimeout: 1,
      initialWaitTime: 1,
      silenceEndCallTimeout: 1,
      turnEagerness: 'patient',
      spellingPatience: 'auto',
      speculativeTurn: true,
      retranscribeOnTurnTimeout: true,
      turnModel: 'turn_v2',
      interruptionIgnoreTerms: ['test-value'],
      mergeWithDefaultIgnoreTerms: true,
      transcribeOnDisabledInterruptions: true,
      softTimeoutConfig: {
        timeoutSeconds: 1,
        message: 'test-value',
        additionalSoftTimeoutMessages: ['test-value'],
        useLlmGeneratedMessage: true,
        randomizeFillers: true,
        maxSoftTimeoutsPerGeneration: 1,
        pauseAfterFiller: true,
        llmGeneratedMessagePromptOverride: 'test-value',
        disableUntilFirstUserMessage: true,
      },
      noisyEnvironmentDetection: true,
      noisyEnvironmentMessage: 'test-value',
    } as never;
    const wire = turnConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mergeWithDefaultIgnoreTerms', () => {
    const value = {
      turnTimeout: 1,
      initialWaitTime: 1,
      silenceEndCallTimeout: 1,
      turnEagerness: 'patient',
      spellingPatience: 'auto',
      speculativeTurn: true,
      retranscribeOnTurnTimeout: true,
      turnModel: 'turn_v2',
      interruptionIgnoreTerms: ['test-value'],
      interruptionIgnoreTermLanguages: ['test-value'],
      transcribeOnDisabledInterruptions: true,
      softTimeoutConfig: {
        timeoutSeconds: 1,
        message: 'test-value',
        additionalSoftTimeoutMessages: ['test-value'],
        useLlmGeneratedMessage: true,
        randomizeFillers: true,
        maxSoftTimeoutsPerGeneration: 1,
        pauseAfterFiller: true,
        llmGeneratedMessagePromptOverride: 'test-value',
        disableUntilFirstUserMessage: true,
      },
      noisyEnvironmentDetection: true,
      noisyEnvironmentMessage: 'test-value',
    } as never;
    const wire = turnConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transcribeOnDisabledInterruptions', () => {
    const value = {
      turnTimeout: 1,
      initialWaitTime: 1,
      silenceEndCallTimeout: 1,
      turnEagerness: 'patient',
      spellingPatience: 'auto',
      speculativeTurn: true,
      retranscribeOnTurnTimeout: true,
      turnModel: 'turn_v2',
      interruptionIgnoreTerms: ['test-value'],
      interruptionIgnoreTermLanguages: ['test-value'],
      mergeWithDefaultIgnoreTerms: true,
      softTimeoutConfig: {
        timeoutSeconds: 1,
        message: 'test-value',
        additionalSoftTimeoutMessages: ['test-value'],
        useLlmGeneratedMessage: true,
        randomizeFillers: true,
        maxSoftTimeoutsPerGeneration: 1,
        pauseAfterFiller: true,
        llmGeneratedMessagePromptOverride: 'test-value',
        disableUntilFirstUserMessage: true,
      },
      noisyEnvironmentDetection: true,
      noisyEnvironmentMessage: 'test-value',
    } as never;
    const wire = turnConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit softTimeoutConfig', () => {
    const value = {
      turnTimeout: 1,
      initialWaitTime: 1,
      silenceEndCallTimeout: 1,
      turnEagerness: 'patient',
      spellingPatience: 'auto',
      speculativeTurn: true,
      retranscribeOnTurnTimeout: true,
      turnModel: 'turn_v2',
      interruptionIgnoreTerms: ['test-value'],
      interruptionIgnoreTermLanguages: ['test-value'],
      mergeWithDefaultIgnoreTerms: true,
      transcribeOnDisabledInterruptions: true,
      noisyEnvironmentDetection: true,
      noisyEnvironmentMessage: 'test-value',
    } as never;
    const wire = turnConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit noisyEnvironmentDetection', () => {
    const value = {
      turnTimeout: 1,
      initialWaitTime: 1,
      silenceEndCallTimeout: 1,
      turnEagerness: 'patient',
      spellingPatience: 'auto',
      speculativeTurn: true,
      retranscribeOnTurnTimeout: true,
      turnModel: 'turn_v2',
      interruptionIgnoreTerms: ['test-value'],
      interruptionIgnoreTermLanguages: ['test-value'],
      mergeWithDefaultIgnoreTerms: true,
      transcribeOnDisabledInterruptions: true,
      softTimeoutConfig: {
        timeoutSeconds: 1,
        message: 'test-value',
        additionalSoftTimeoutMessages: ['test-value'],
        useLlmGeneratedMessage: true,
        randomizeFillers: true,
        maxSoftTimeoutsPerGeneration: 1,
        pauseAfterFiller: true,
        llmGeneratedMessagePromptOverride: 'test-value',
        disableUntilFirstUserMessage: true,
      },
      noisyEnvironmentMessage: 'test-value',
    } as never;
    const wire = turnConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit noisyEnvironmentMessage', () => {
    const value = {
      turnTimeout: 1,
      initialWaitTime: 1,
      silenceEndCallTimeout: 1,
      turnEagerness: 'patient',
      spellingPatience: 'auto',
      speculativeTurn: true,
      retranscribeOnTurnTimeout: true,
      turnModel: 'turn_v2',
      interruptionIgnoreTerms: ['test-value'],
      interruptionIgnoreTermLanguages: ['test-value'],
      mergeWithDefaultIgnoreTerms: true,
      transcribeOnDisabledInterruptions: true,
      softTimeoutConfig: {
        timeoutSeconds: 1,
        message: 'test-value',
        additionalSoftTimeoutMessages: ['test-value'],
        useLlmGeneratedMessage: true,
        randomizeFillers: true,
        maxSoftTimeoutsPerGeneration: 1,
        pauseAfterFiller: true,
        llmGeneratedMessagePromptOverride: 'test-value',
        disableUntilFirstUserMessage: true,
      },
      noisyEnvironmentDetection: true,
    } as never;
    const wire = turnConfigRequest.jsonOrThrow(value);
    const roundTripped = turnConfigResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
