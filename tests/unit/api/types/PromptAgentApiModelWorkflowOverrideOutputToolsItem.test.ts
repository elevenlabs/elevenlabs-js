import { describe, it, expect } from '@jest/globals';
import {
  promptAgentApiModelWorkflowOverrideOutputToolsItem,
  promptAgentApiModelWorkflowOverrideOutputToolsItemRequest,
  promptAgentApiModelWorkflowOverrideOutputToolsItemResponse,
} from '../../../../src/api/types/PromptAgentApiModelWorkflowOverrideOutputToolsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PromptAgentApiModelWorkflowOverrideOutputToolsItem', () => {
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
      promptAgentApiModelWorkflowOverrideOutputToolsItemResponse.parseOrThrow(
        promptAgentApiModelWorkflowOverrideOutputToolsItemRequest.jsonOrThrow(value),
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
      promptAgentApiModelWorkflowOverrideOutputToolsItemResponse.parseOrThrow(
        promptAgentApiModelWorkflowOverrideOutputToolsItemRequest.jsonOrThrow(value),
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
      promptAgentApiModelWorkflowOverrideOutputToolsItemResponse.parseOrThrow(
        promptAgentApiModelWorkflowOverrideOutputToolsItemRequest.jsonOrThrow(value),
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
      promptAgentApiModelWorkflowOverrideOutputToolsItemResponse.parseOrThrow(
        promptAgentApiModelWorkflowOverrideOutputToolsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ApiIntegrationWebhookToolConfigOutput', () => {
    const value = {
      type: 'api_integration_webhook',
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
      toolVersion: 'test-value',
      apiIntegrationId: 'test-value',
      apiIntegrationConnectionId: 'test-value',
      apiSchemaOverrides: { responseFilters: ['test-value'] },
    } as never;
    expect(() =>
      promptAgentApiModelWorkflowOverrideOutputToolsItemResponse.parseOrThrow(
        promptAgentApiModelWorkflowOverrideOutputToolsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: 5', () => {
    const value = { type: 'smb' } as never;
    expect(() =>
      promptAgentApiModelWorkflowOverrideOutputToolsItemResponse.parseOrThrow(
        promptAgentApiModelWorkflowOverrideOutputToolsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
