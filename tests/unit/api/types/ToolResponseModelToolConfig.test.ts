import { describe, it, expect } from '@jest/globals';
import {
  toolResponseModelToolConfig,
  toolResponseModelToolConfigRequest,
  toolResponseModelToolConfigResponse,
} from '../../../../src/api/types/ToolResponseModelToolConfig';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ToolResponseModelToolConfig', () => {
  it('accepts branch: WebhookToolConfigOutput', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 5,
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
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
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      apiSchema: { url: 'test-value', authResolvedParams: ['test-value'] },
      followRedirects: true,
      followRedirectsAllowedDomains: ['test-value'],
      type: 'webhook',
    } as never;
    expect(() =>
      toolResponseModelToolConfigResponse.parseOrThrow(
        toolResponseModelToolConfigRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ClientToolConfigOutput', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: -1,
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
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
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        required: ['test-value'],
      },
      expectsResponse: true,
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      type: 'client',
    } as never;
    expect(() =>
      toolResponseModelToolConfigResponse.parseOrThrow(
        toolResponseModelToolConfigRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: SystemToolConfigOutput', () => {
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
    expect(() =>
      toolResponseModelToolConfigResponse.parseOrThrow(
        toolResponseModelToolConfigRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: McpToolConfigOutput', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 5,
      disableInterruptions: true,
      interruptionMode: 'allow',
      forcePreToolSpeech: true,
      preToolSpeech: 'auto',
      assignments: [
        {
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
      integrationType: 'mcp_server',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        required: ['test-value'],
      },
      approvalPolicy: 'auto_approve_all',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      mcpInputSchema: { key: {} },
      executionMode: 'immediate',
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
      type: 'mcp',
    } as never;
    expect(() =>
      toolResponseModelToolConfigResponse.parseOrThrow(
        toolResponseModelToolConfigRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
