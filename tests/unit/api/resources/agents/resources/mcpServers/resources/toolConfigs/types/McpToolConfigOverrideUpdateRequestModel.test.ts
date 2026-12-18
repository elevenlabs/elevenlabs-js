import { describe, it, expect } from '@jest/globals';
import {
  mcpToolConfigOverrideUpdateRequestModel,
  mcpToolConfigOverrideUpdateRequestModelRequest,
  mcpToolConfigOverrideUpdateRequestModelResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/mcpServers/resources/toolConfigs/types/McpToolConfigOverrideUpdateRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('McpToolConfigOverrideUpdateRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      disableInterruptions: true,
      interruptionMode: 'allow',
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      executionMode: 'immediate',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      responseTimeoutSecs: 5,
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
    } as never;
    const wire = mcpToolConfigOverrideUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOverrideUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit forcePreToolSpeech', () => {
    const value = {
      preToolSpeech: 'auto',
      disableInterruptions: true,
      interruptionMode: 'allow',
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      executionMode: 'immediate',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      responseTimeoutSecs: 5,
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
    } as never;
    const wire = mcpToolConfigOverrideUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOverrideUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit preToolSpeech', () => {
    const value = {
      forcePreToolSpeech: true,
      disableInterruptions: true,
      interruptionMode: 'allow',
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      executionMode: 'immediate',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      responseTimeoutSecs: 5,
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
    } as never;
    const wire = mcpToolConfigOverrideUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOverrideUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit disableInterruptions', () => {
    const value = {
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      interruptionMode: 'allow',
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      executionMode: 'immediate',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      responseTimeoutSecs: 5,
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
    } as never;
    const wire = mcpToolConfigOverrideUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOverrideUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit interruptionMode', () => {
    const value = {
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      disableInterruptions: true,
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      executionMode: 'immediate',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      responseTimeoutSecs: 5,
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
    } as never;
    const wire = mcpToolConfigOverrideUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOverrideUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolCallSound', () => {
    const value = {
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      disableInterruptions: true,
      interruptionMode: 'allow',
      toolCallSoundBehavior: 'auto',
      executionMode: 'immediate',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      responseTimeoutSecs: 5,
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
    } as never;
    const wire = mcpToolConfigOverrideUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOverrideUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolCallSoundBehavior', () => {
    const value = {
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      disableInterruptions: true,
      interruptionMode: 'allow',
      toolCallSound: 'typing',
      executionMode: 'immediate',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      responseTimeoutSecs: 5,
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
    } as never;
    const wire = mcpToolConfigOverrideUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOverrideUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit executionMode', () => {
    const value = {
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      disableInterruptions: true,
      interruptionMode: 'allow',
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      responseTimeoutSecs: 5,
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
    } as never;
    const wire = mcpToolConfigOverrideUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOverrideUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit largeResultHandling', () => {
    const value = {
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      disableInterruptions: true,
      interruptionMode: 'allow',
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      executionMode: 'immediate',
      responseTimeoutSecs: 5,
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
    } as never;
    const wire = mcpToolConfigOverrideUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOverrideUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit responseTimeoutSecs', () => {
    const value = {
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      disableInterruptions: true,
      interruptionMode: 'allow',
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      executionMode: 'immediate',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
    } as never;
    const wire = mcpToolConfigOverrideUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOverrideUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit assignments', () => {
    const value = {
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      disableInterruptions: true,
      interruptionMode: 'allow',
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      executionMode: 'immediate',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      responseTimeoutSecs: 5,
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
    } as never;
    const wire = mcpToolConfigOverrideUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOverrideUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit inputOverrides', () => {
    const value = {
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      disableInterruptions: true,
      interruptionMode: 'allow',
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      executionMode: 'immediate',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      responseTimeoutSecs: 5,
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      responseMocks: [
        {
          parameterConditions: [
            { eval: { type: 'llm', description: 'test-value' }, path: 'test-value' },
          ],
          mockResult: 'test-value',
          isError: true,
        },
      ],
    } as never;
    const wire = mcpToolConfigOverrideUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOverrideUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit responseMocks', () => {
    const value = {
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      disableInterruptions: true,
      interruptionMode: 'allow',
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      executionMode: 'immediate',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      responseTimeoutSecs: 5,
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as never;
    const wire = mcpToolConfigOverrideUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOverrideUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
