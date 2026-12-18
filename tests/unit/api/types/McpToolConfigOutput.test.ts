import { describe, it, expect } from '@jest/globals';
import {
  mcpToolConfigOutput,
  mcpToolConfigOutputRequest,
  mcpToolConfigOutputResponse,
} from '../../../../src/api/types/McpToolConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('McpToolConfigOutput', () => {
  it('round-trips fully populated', () => {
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
      integrationType: 'mcp_server',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        type: 'object',
        required: ['test-value'],
        properties: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
        requiredConstraints: {},
        additionalProperties: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValuesDynamicVariable: 'test-value',
          isOmitted: true,
        },
      },
      approvalPolicy: 'auto_approve_all',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      mcpInputSchema: { key: {} },
      executionMode: 'immediate',
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as never;
    const wire = mcpToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit responseTimeoutSecs', () => {
    const value = {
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
      integrationType: 'mcp_server',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        type: 'object',
        required: ['test-value'],
        properties: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
        requiredConstraints: {},
        additionalProperties: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValuesDynamicVariable: 'test-value',
          isOmitted: true,
        },
      },
      approvalPolicy: 'auto_approve_all',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      mcpInputSchema: { key: {} },
      executionMode: 'immediate',
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as never;
    const wire = mcpToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit disableInterruptions', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 5,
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
      integrationType: 'mcp_server',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        type: 'object',
        required: ['test-value'],
        properties: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
        requiredConstraints: {},
        additionalProperties: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValuesDynamicVariable: 'test-value',
          isOmitted: true,
        },
      },
      approvalPolicy: 'auto_approve_all',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      mcpInputSchema: { key: {} },
      executionMode: 'immediate',
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as never;
    const wire = mcpToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit interruptionMode', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 5,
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
      integrationType: 'mcp_server',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        type: 'object',
        required: ['test-value'],
        properties: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
        requiredConstraints: {},
        additionalProperties: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValuesDynamicVariable: 'test-value',
          isOmitted: true,
        },
      },
      approvalPolicy: 'auto_approve_all',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      mcpInputSchema: { key: {} },
      executionMode: 'immediate',
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as never;
    const wire = mcpToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit forcePreToolSpeech', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 5,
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
      integrationType: 'mcp_server',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        type: 'object',
        required: ['test-value'],
        properties: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
        requiredConstraints: {},
        additionalProperties: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValuesDynamicVariable: 'test-value',
          isOmitted: true,
        },
      },
      approvalPolicy: 'auto_approve_all',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      mcpInputSchema: { key: {} },
      executionMode: 'immediate',
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as never;
    const wire = mcpToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit preToolSpeech', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 5,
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
      integrationType: 'mcp_server',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        type: 'object',
        required: ['test-value'],
        properties: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
        requiredConstraints: {},
        additionalProperties: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValuesDynamicVariable: 'test-value',
          isOmitted: true,
        },
      },
      approvalPolicy: 'auto_approve_all',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      mcpInputSchema: { key: {} },
      executionMode: 'immediate',
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as never;
    const wire = mcpToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit assignments', () => {
    const value = {
      name: 'test-value',
      description: 'test-value',
      responseTimeoutSecs: 5,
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
      integrationType: 'mcp_server',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        type: 'object',
        required: ['test-value'],
        properties: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
        requiredConstraints: {},
        additionalProperties: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValuesDynamicVariable: 'test-value',
          isOmitted: true,
        },
      },
      approvalPolicy: 'auto_approve_all',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      mcpInputSchema: { key: {} },
      executionMode: 'immediate',
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as never;
    const wire = mcpToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolCallSound', () => {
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
      integrationType: 'mcp_server',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        type: 'object',
        required: ['test-value'],
        properties: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
        requiredConstraints: {},
        additionalProperties: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValuesDynamicVariable: 'test-value',
          isOmitted: true,
        },
      },
      approvalPolicy: 'auto_approve_all',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      mcpInputSchema: { key: {} },
      executionMode: 'immediate',
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as never;
    const wire = mcpToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolCallSoundBehavior', () => {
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
      integrationType: 'mcp_server',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        type: 'object',
        required: ['test-value'],
        properties: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
        requiredConstraints: {},
        additionalProperties: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValuesDynamicVariable: 'test-value',
          isOmitted: true,
        },
      },
      approvalPolicy: 'auto_approve_all',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      mcpInputSchema: { key: {} },
      executionMode: 'immediate',
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as never;
    const wire = mcpToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit toolErrorHandlingMode', () => {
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
      integrationType: 'mcp_server',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        type: 'object',
        required: ['test-value'],
        properties: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
        requiredConstraints: {},
        additionalProperties: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValuesDynamicVariable: 'test-value',
          isOmitted: true,
        },
      },
      approvalPolicy: 'auto_approve_all',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      mcpInputSchema: { key: {} },
      executionMode: 'immediate',
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as never;
    const wire = mcpToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit largeResultHandling', () => {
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
      integrationType: 'mcp_server',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        type: 'object',
        required: ['test-value'],
        properties: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
        requiredConstraints: {},
        additionalProperties: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValuesDynamicVariable: 'test-value',
          isOmitted: true,
        },
      },
      approvalPolicy: 'auto_approve_all',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      mcpInputSchema: { key: {} },
      executionMode: 'immediate',
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as never;
    const wire = mcpToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parameters', () => {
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
      integrationType: 'mcp_server',
      approvalPolicy: 'auto_approve_all',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      mcpInputSchema: { key: {} },
      executionMode: 'immediate',
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as never;
    const wire = mcpToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit approvalPolicy', () => {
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
      integrationType: 'mcp_server',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        type: 'object',
        required: ['test-value'],
        properties: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
        requiredConstraints: {},
        additionalProperties: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValuesDynamicVariable: 'test-value',
          isOmitted: true,
        },
      },
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      mcpInputSchema: { key: {} },
      executionMode: 'immediate',
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as never;
    const wire = mcpToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit mcpInputSchema', () => {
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
      integrationType: 'mcp_server',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        type: 'object',
        required: ['test-value'],
        properties: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
        requiredConstraints: {},
        additionalProperties: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValuesDynamicVariable: 'test-value',
          isOmitted: true,
        },
      },
      approvalPolicy: 'auto_approve_all',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      executionMode: 'immediate',
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as never;
    const wire = mcpToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit executionMode', () => {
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
      integrationType: 'mcp_server',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        type: 'object',
        required: ['test-value'],
        properties: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
        requiredConstraints: {},
        additionalProperties: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValuesDynamicVariable: 'test-value',
          isOmitted: true,
        },
      },
      approvalPolicy: 'auto_approve_all',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      mcpInputSchema: { key: {} },
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as never;
    const wire = mcpToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit inputOverrides', () => {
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
      integrationType: 'mcp_server',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        type: 'object',
        required: ['test-value'],
        properties: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
        requiredConstraints: {},
        additionalProperties: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValuesDynamicVariable: 'test-value',
          isOmitted: true,
        },
      },
      approvalPolicy: 'auto_approve_all',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      mcpInputSchema: { key: {} },
      executionMode: 'immediate',
    } as never;
    const wire = mcpToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = mcpToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      description: 'test-value',
      responseTimeoutSecs: 5,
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
      integrationType: 'mcp_server',
      parameters: {
        description: 'test-value',
        dynamicVariable: 'test-value',
        constantValue: { key: {} },
        isOmitted: true,
        type: 'object',
        required: ['test-value'],
        properties: {
          key: {
            type: 'boolean',
            description: 'test-value',
            enum: ['test-value'],
            isSystemProvided: true,
            dynamicVariable: 'test-value',
            allowedValuesDynamicVariable: 'test-value',
            isOmitted: true,
          },
        },
        requiredConstraints: {},
        additionalProperties: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValuesDynamicVariable: 'test-value',
          isOmitted: true,
        },
      },
      approvalPolicy: 'auto_approve_all',
      mcpToolName: 'test-value',
      mcpToolDescription: 'test-value',
      mcpServerId: 'test-value',
      mcpServerName: 'test-value',
      mcpInputSchema: { key: {} },
      executionMode: 'immediate',
      inputOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
    } as unknown;
    expect(() => mcpToolConfigOutputRequest.jsonOrThrow(value)).toThrow();
  });
});
