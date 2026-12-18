import { describe, it, expect } from '@jest/globals';
import {
  mcpServerConfigOutput,
  mcpServerConfigOutputRequest,
  mcpServerConfigOutputResponse,
} from '../../../../src/api/types/McpServerConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('McpServerConfigOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
      description: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit approvalPolicy', () => {
    const value = {
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
      description: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolApprovalHashes', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
      description: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit transport', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
      description: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit secretToken', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
      description: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requestHeaders', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
      description: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requestMeta', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
      description: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit authConnection', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      name: 'test-value',
      description: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit forcePreToolSpeech', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
      description: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit preToolSpeech', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
      description: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit disableInterruptions', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
      description: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit interruptionMode', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
      description: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolCallSound', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
      description: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolCallSoundBehavior', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
      description: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit executionMode', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
      description: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit largeResultHandling', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
      description: 'test-value',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      disableInterruptions: true,
      interruptionMode: 'allow',
      toolCallSound: 'typing',
      toolCallSoundBehavior: 'auto',
      executionMode: 'immediate',
      responseTimeoutSecs: 5,
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit responseTimeoutSecs', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
      description: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolConfigOverrides', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
      description: 'test-value',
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
      disableCompression: true,
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit disableCompression', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 'test-value',
      description: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
    } as never;
    const wire = mcpServerConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpServerConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      approvalPolicy: 'auto_approve_all',
      toolApprovalHashes: [
        { toolName: 'test-value', toolHash: 'test-value', approvalPolicy: 'auto_approved' },
      ],
      transport: 'SSE',
      url: 'test-value',
      secretToken: { secretId: 'test-value' },
      requestHeaders: { key: 'test-value' },
      requestMeta: { key: 'test-value' },
      authConnection: { authConnectionId: 'test-value' },
      name: 42,
      description: 'test-value',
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
      toolConfigOverrides: [
        {
          toolName: 'test-value',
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
              dynamicVariable: 'test-value',
              valuePath: 'test-value',
              sanitize: true,
              preserveNativeType: true,
            },
          ],
          inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
          responseMocks: [{ mockResult: 'test-value', isError: true }],
        },
      ],
      disableCompression: true,
    } as unknown;
    expect(() => mcpServerConfigOutputRequest.jsonOrThrow(value)).toThrow();
  });
});
