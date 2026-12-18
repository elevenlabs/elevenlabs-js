import { describe, it, expect } from '@jest/globals';
import {
  mcpServerRequestModel,
  mcpServerRequestModelRequest,
  mcpServerRequestModelResponse,
} from '../../../../../../../../src/api/resources/agents/resources/mcpServers/types/McpServerRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('McpServerRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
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
    } as never;
    const wire = mcpServerRequestModelRequest.jsonOrThrow(value);
    const roundTripped = mcpServerRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
