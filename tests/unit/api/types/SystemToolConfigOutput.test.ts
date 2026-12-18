import { describe, it, expect } from '@jest/globals';
import {
  systemToolConfigOutput,
  systemToolConfigOutputRequest,
  systemToolConfigOutputResponse,
} from '../../../../src/api/types/SystemToolConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SystemToolConfigOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'system',
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 1,
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      toolErrorHandlingMode: 'auto',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      params: { systemToolType: 'end_call' },
    } as never;
    const wire = systemToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = systemToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 1,
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      toolErrorHandlingMode: 'auto',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      params: { systemToolType: 'end_call' },
    } as never;
    const wire = systemToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = systemToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      type: 'system',
      name: 'test-value',
      responseTimeoutSecs: 1,
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      toolErrorHandlingMode: 'auto',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      params: { systemToolType: 'end_call' },
    } as never;
    const wire = systemToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = systemToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit responseTimeoutSecs', () => {
    const value = {
      type: 'system',
      name: 'test-value',
      description: 'test-value',
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      toolErrorHandlingMode: 'auto',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      params: { systemToolType: 'end_call' },
    } as never;
    const wire = systemToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = systemToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit disableInterruptions', () => {
    const value = {
      type: 'system',
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 1,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      toolErrorHandlingMode: 'auto',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      params: { systemToolType: 'end_call' },
    } as never;
    const wire = systemToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = systemToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit interruptionMode', () => {
    const value = {
      type: 'system',
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 1,
      disableInterruptions: true,
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      toolErrorHandlingMode: 'auto',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      params: { systemToolType: 'end_call' },
    } as never;
    const wire = systemToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = systemToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit forcePreToolSpeech', () => {
    const value = {
      type: 'system',
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 1,
      disableInterruptions: true,
      interruptionMode: 'allow',
      preToolSpeech: 'auto',
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      toolErrorHandlingMode: 'auto',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      params: { systemToolType: 'end_call' },
    } as never;
    const wire = systemToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = systemToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit preToolSpeech', () => {
    const value = {
      type: 'system',
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 1,
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      toolErrorHandlingMode: 'auto',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      params: { systemToolType: 'end_call' },
    } as never;
    const wire = systemToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = systemToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit assignments', () => {
    const value = {
      type: 'system',
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 1,
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      toolErrorHandlingMode: 'auto',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      params: { systemToolType: 'end_call' },
    } as never;
    const wire = systemToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = systemToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolCallSound', () => {
    const value = {
      type: 'system',
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 1,
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      toolCallSoundBehavior: 'auto',
      toolErrorHandlingMode: 'auto',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      params: { systemToolType: 'end_call' },
    } as never;
    const wire = systemToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = systemToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolCallSoundBehavior', () => {
    const value = {
      type: 'system',
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 1,
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      toolCallSound: 'typing',
      toolErrorHandlingMode: 'auto',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      params: { systemToolType: 'end_call' },
    } as never;
    const wire = systemToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = systemToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolErrorHandlingMode', () => {
    const value = {
      type: 'system',
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 1,
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      params: { systemToolType: 'end_call' },
    } as never;
    const wire = systemToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = systemToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit largeResultHandling', () => {
    const value = {
      type: 'system',
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 1,
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      toolErrorHandlingMode: 'auto',
      params: { systemToolType: 'end_call' },
    } as never;
    const wire = systemToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = systemToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      type: 'system',
      name: 42,
      description: 'test-value',
      responseTimeoutSecs: 1,
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
          source: 'response',
          dynamicVariable: 'test-value',
          valuePath: 'test-value',
          sanitize: true,
          preserveNativeType: true,
        },
      ],
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      toolErrorHandlingMode: 'auto',
      largeResultHandling: {
        enabled: true,
        maxTextResultLength: 262144,
        maxVoiceResultLength: 262144,
      },
      params: { systemToolType: 'end_call' },
    } as unknown;
    expect(() => systemToolConfigOutputRequest.jsonOrThrow(value)).toThrow();
  });
});
