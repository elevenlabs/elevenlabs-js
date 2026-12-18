import { describe, it, expect } from '@jest/globals';
import {
  mcpServerConfigUpdateRequestModel,
  mcpServerConfigUpdateRequestModelRequest,
  mcpServerConfigUpdateRequestModelResponse,
} from '../../../../../../../../src/api/resources/agents/resources/mcpServers/types/McpServerConfigUpdateRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('McpServerConfigUpdateRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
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
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      disableCompression: true,
      secretToken: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = mcpServerConfigUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit approvalPolicy', () => {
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
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      disableCompression: true,
      secretToken: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = mcpServerConfigUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit forcePreToolSpeech', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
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
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      disableCompression: true,
      secretToken: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = mcpServerConfigUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit preToolSpeech', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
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
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      disableCompression: true,
      secretToken: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = mcpServerConfigUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit disableInterruptions', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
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
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      disableCompression: true,
      secretToken: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = mcpServerConfigUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit interruptionMode', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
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
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      disableCompression: true,
      secretToken: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = mcpServerConfigUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolCallSound', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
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
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      disableCompression: true,
      secretToken: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = mcpServerConfigUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolCallSoundBehavior', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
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
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      disableCompression: true,
      secretToken: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = mcpServerConfigUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit executionMode', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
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
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      disableCompression: true,
      secretToken: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = mcpServerConfigUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit largeResultHandling', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      disableInterruptions: true,
      interruptionMode: 'allow',
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      executionMode: 'immediate',
      responseTimeoutSecs: 5,
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      disableCompression: true,
      secretToken: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = mcpServerConfigUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit responseTimeoutSecs', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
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
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      disableCompression: true,
      secretToken: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = mcpServerConfigUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requestHeaders', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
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
      requestMeta: { key: 'test-value' },
      disableCompression: true,
      secretToken: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = mcpServerConfigUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requestMeta', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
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
      requestHeaders: { key: 'test-value' },
      disableCompression: true,
      secretToken: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = mcpServerConfigUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit disableCompression', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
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
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      secretToken: { secretId: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = mcpServerConfigUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit secretToken', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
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
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      disableCompression: true,
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = mcpServerConfigUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit authConnection', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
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
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      disableCompression: true,
      secretToken: { secretId: 'test-value' },
    } as never;
    const wire = mcpServerConfigUpdateRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigUpdateRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
