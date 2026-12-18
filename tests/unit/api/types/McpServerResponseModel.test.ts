import { describe, it, expect } from '@jest/globals';
import {
  mcpServerResponseModel,
  mcpServerResponseModelRequest,
  mcpServerResponseModelResponse,
} from '../../../../src/api/types/McpServerResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('McpServerResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      config: {
        approvalPolicy: 'auto_approve_all',
        toolApprovalHashes: [{ toolName: 'test-value', toolHash: 'test-value' }],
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
            disableInterruptions: true,
            responseTimeoutSecs: 5,
          },
        ],
        disableCompression: true,
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      dependentAgents: [
        {
          referencedResourceIds: ['test-value'],
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
      metadata: { createdAt: 1, ownerUserId: 'test-value' },
    } as never;
    const wire = mcpServerResponseModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit accessInfo', () => {
    const value = {
      id: 'test-value',
      config: {
        approvalPolicy: 'auto_approve_all',
        toolApprovalHashes: [{ toolName: 'test-value', toolHash: 'test-value' }],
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
            disableInterruptions: true,
            responseTimeoutSecs: 5,
          },
        ],
        disableCompression: true,
      },
      dependentAgents: [
        {
          referencedResourceIds: ['test-value'],
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
      metadata: { createdAt: 1, ownerUserId: 'test-value' },
    } as never;
    const wire = mcpServerResponseModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dependentAgents', () => {
    const value = {
      id: 'test-value',
      config: {
        approvalPolicy: 'auto_approve_all',
        toolApprovalHashes: [{ toolName: 'test-value', toolHash: 'test-value' }],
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
            disableInterruptions: true,
            responseTimeoutSecs: 5,
          },
        ],
        disableCompression: true,
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      metadata: { createdAt: 1, ownerUserId: 'test-value' },
    } as never;
    const wire = mcpServerResponseModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      config: {
        approvalPolicy: 'auto_approve_all',
        toolApprovalHashes: [{ toolName: 'test-value', toolHash: 'test-value' }],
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
            disableInterruptions: true,
            responseTimeoutSecs: 5,
          },
        ],
        disableCompression: true,
      },
      accessInfo: {
        isCreator: true,
        creatorName: 'test-value',
        creatorEmail: 'test-value',
        role: 'admin',
        anonymousAccessLevelOverride: 'admin',
        accessSource: 'creator',
      },
      dependentAgents: [
        {
          referencedResourceIds: ['test-value'],
          id: 'test-value',
          name: 'test-value',
          createdAtUnixSecs: 1,
          accessLevel: 'admin',
          type: 'available',
        },
      ],
      metadata: { createdAt: 1, ownerUserId: 'test-value' },
    } as unknown;
    expect(() => mcpServerResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
