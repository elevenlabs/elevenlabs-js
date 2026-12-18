import { describe, it, expect } from '@jest/globals';
import {
  softTimeoutConfigWorkflowOverride,
  softTimeoutConfigWorkflowOverrideRequest,
  softTimeoutConfigWorkflowOverrideResponse,
} from '../../../../src/api/types/SoftTimeoutConfigWorkflowOverride';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SoftTimeoutConfigWorkflowOverride', () => {
  it('round-trips fully populated', () => {
    const value = {
      timeoutSeconds: 1,
      message: 'test-value',
      additionalSoftTimeoutMessages: ['test-value'],
      useLlmGeneratedMessage: true,
      randomizeFillers: true,
      maxSoftTimeoutsPerGeneration: 1,
      pauseAfterFiller: true,
      llmGeneratedMessagePromptOverride: 'test-value',
      disableUntilFirstUserMessage: true,
    } as never;
    const wire = softTimeoutConfigWorkflowOverrideRequest.jsonOrThrow(value);
    const roundTripped = softTimeoutConfigWorkflowOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit timeoutSeconds', () => {
    const value = {
      message: 'test-value',
      additionalSoftTimeoutMessages: ['test-value'],
      useLlmGeneratedMessage: true,
      randomizeFillers: true,
      maxSoftTimeoutsPerGeneration: 1,
      pauseAfterFiller: true,
      llmGeneratedMessagePromptOverride: 'test-value',
      disableUntilFirstUserMessage: true,
    } as never;
    const wire = softTimeoutConfigWorkflowOverrideRequest.jsonOrThrow(value);
    const roundTripped = softTimeoutConfigWorkflowOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit message', () => {
    const value = {
      timeoutSeconds: 1,
      additionalSoftTimeoutMessages: ['test-value'],
      useLlmGeneratedMessage: true,
      randomizeFillers: true,
      maxSoftTimeoutsPerGeneration: 1,
      pauseAfterFiller: true,
      llmGeneratedMessagePromptOverride: 'test-value',
      disableUntilFirstUserMessage: true,
    } as never;
    const wire = softTimeoutConfigWorkflowOverrideRequest.jsonOrThrow(value);
    const roundTripped = softTimeoutConfigWorkflowOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit additionalSoftTimeoutMessages', () => {
    const value = {
      timeoutSeconds: 1,
      message: 'test-value',
      useLlmGeneratedMessage: true,
      randomizeFillers: true,
      maxSoftTimeoutsPerGeneration: 1,
      pauseAfterFiller: true,
      llmGeneratedMessagePromptOverride: 'test-value',
      disableUntilFirstUserMessage: true,
    } as never;
    const wire = softTimeoutConfigWorkflowOverrideRequest.jsonOrThrow(value);
    const roundTripped = softTimeoutConfigWorkflowOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit useLlmGeneratedMessage', () => {
    const value = {
      timeoutSeconds: 1,
      message: 'test-value',
      additionalSoftTimeoutMessages: ['test-value'],
      randomizeFillers: true,
      maxSoftTimeoutsPerGeneration: 1,
      pauseAfterFiller: true,
      llmGeneratedMessagePromptOverride: 'test-value',
      disableUntilFirstUserMessage: true,
    } as never;
    const wire = softTimeoutConfigWorkflowOverrideRequest.jsonOrThrow(value);
    const roundTripped = softTimeoutConfigWorkflowOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit randomizeFillers', () => {
    const value = {
      timeoutSeconds: 1,
      message: 'test-value',
      additionalSoftTimeoutMessages: ['test-value'],
      useLlmGeneratedMessage: true,
      maxSoftTimeoutsPerGeneration: 1,
      pauseAfterFiller: true,
      llmGeneratedMessagePromptOverride: 'test-value',
      disableUntilFirstUserMessage: true,
    } as never;
    const wire = softTimeoutConfigWorkflowOverrideRequest.jsonOrThrow(value);
    const roundTripped = softTimeoutConfigWorkflowOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxSoftTimeoutsPerGeneration', () => {
    const value = {
      timeoutSeconds: 1,
      message: 'test-value',
      additionalSoftTimeoutMessages: ['test-value'],
      useLlmGeneratedMessage: true,
      randomizeFillers: true,
      pauseAfterFiller: true,
      llmGeneratedMessagePromptOverride: 'test-value',
      disableUntilFirstUserMessage: true,
    } as never;
    const wire = softTimeoutConfigWorkflowOverrideRequest.jsonOrThrow(value);
    const roundTripped = softTimeoutConfigWorkflowOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pauseAfterFiller', () => {
    const value = {
      timeoutSeconds: 1,
      message: 'test-value',
      additionalSoftTimeoutMessages: ['test-value'],
      useLlmGeneratedMessage: true,
      randomizeFillers: true,
      maxSoftTimeoutsPerGeneration: 1,
      llmGeneratedMessagePromptOverride: 'test-value',
      disableUntilFirstUserMessage: true,
    } as never;
    const wire = softTimeoutConfigWorkflowOverrideRequest.jsonOrThrow(value);
    const roundTripped = softTimeoutConfigWorkflowOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit llmGeneratedMessagePromptOverride', () => {
    const value = {
      timeoutSeconds: 1,
      message: 'test-value',
      additionalSoftTimeoutMessages: ['test-value'],
      useLlmGeneratedMessage: true,
      randomizeFillers: true,
      maxSoftTimeoutsPerGeneration: 1,
      pauseAfterFiller: true,
      disableUntilFirstUserMessage: true,
    } as never;
    const wire = softTimeoutConfigWorkflowOverrideRequest.jsonOrThrow(value);
    const roundTripped = softTimeoutConfigWorkflowOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit disableUntilFirstUserMessage', () => {
    const value = {
      timeoutSeconds: 1,
      message: 'test-value',
      additionalSoftTimeoutMessages: ['test-value'],
      useLlmGeneratedMessage: true,
      randomizeFillers: true,
      maxSoftTimeoutsPerGeneration: 1,
      pauseAfterFiller: true,
      llmGeneratedMessagePromptOverride: 'test-value',
    } as never;
    const wire = softTimeoutConfigWorkflowOverrideRequest.jsonOrThrow(value);
    const roundTripped = softTimeoutConfigWorkflowOverrideResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
