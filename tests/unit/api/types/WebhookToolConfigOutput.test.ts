import { describe, it, expect } from '@jest/globals';
import {
  webhookToolConfigOutput,
  webhookToolConfigOutputRequest,
  webhookToolConfigOutputResponse,
} from '../../../../src/api/types/WebhookToolConfigOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WebhookToolConfigOutput', () => {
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
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      apiSchema: {
        requestHeaders: { key: 'test-value' },
        url: 'test-value',
        method: 'GET',
        pathParamsSchema: {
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
        queryParamsSchema: {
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
          required: ['test-value'],
        },
        requestBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseFilter: { filters: ['test-value'] },
        contentType: 'application/json',
        authResolvedParams: ['test-value'],
        authConnection: { authConnectionId: 'test-value' },
      },
      followRedirects: true,
      followRedirectsAllowedDomains: ['test-value'],
    } as never;
    const wire = webhookToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolConfigOutputResponse.parseOrThrow(wire);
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
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      apiSchema: {
        requestHeaders: { key: 'test-value' },
        url: 'test-value',
        method: 'GET',
        pathParamsSchema: {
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
        queryParamsSchema: {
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
          required: ['test-value'],
        },
        requestBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseFilter: { filters: ['test-value'] },
        contentType: 'application/json',
        authResolvedParams: ['test-value'],
        authConnection: { authConnectionId: 'test-value' },
      },
      followRedirects: true,
      followRedirectsAllowedDomains: ['test-value'],
    } as never;
    const wire = webhookToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolConfigOutputResponse.parseOrThrow(wire);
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
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      apiSchema: {
        requestHeaders: { key: 'test-value' },
        url: 'test-value',
        method: 'GET',
        pathParamsSchema: {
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
        queryParamsSchema: {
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
          required: ['test-value'],
        },
        requestBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseFilter: { filters: ['test-value'] },
        contentType: 'application/json',
        authResolvedParams: ['test-value'],
        authConnection: { authConnectionId: 'test-value' },
      },
      followRedirects: true,
      followRedirectsAllowedDomains: ['test-value'],
    } as never;
    const wire = webhookToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolConfigOutputResponse.parseOrThrow(wire);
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
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      apiSchema: {
        requestHeaders: { key: 'test-value' },
        url: 'test-value',
        method: 'GET',
        pathParamsSchema: {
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
        queryParamsSchema: {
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
          required: ['test-value'],
        },
        requestBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseFilter: { filters: ['test-value'] },
        contentType: 'application/json',
        authResolvedParams: ['test-value'],
        authConnection: { authConnectionId: 'test-value' },
      },
      followRedirects: true,
      followRedirectsAllowedDomains: ['test-value'],
    } as never;
    const wire = webhookToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolConfigOutputResponse.parseOrThrow(wire);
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
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      apiSchema: {
        requestHeaders: { key: 'test-value' },
        url: 'test-value',
        method: 'GET',
        pathParamsSchema: {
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
        queryParamsSchema: {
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
          required: ['test-value'],
        },
        requestBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseFilter: { filters: ['test-value'] },
        contentType: 'application/json',
        authResolvedParams: ['test-value'],
        authConnection: { authConnectionId: 'test-value' },
      },
      followRedirects: true,
      followRedirectsAllowedDomains: ['test-value'],
    } as never;
    const wire = webhookToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolConfigOutputResponse.parseOrThrow(wire);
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
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      apiSchema: {
        requestHeaders: { key: 'test-value' },
        url: 'test-value',
        method: 'GET',
        pathParamsSchema: {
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
        queryParamsSchema: {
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
          required: ['test-value'],
        },
        requestBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseFilter: { filters: ['test-value'] },
        contentType: 'application/json',
        authResolvedParams: ['test-value'],
        authConnection: { authConnectionId: 'test-value' },
      },
      followRedirects: true,
      followRedirectsAllowedDomains: ['test-value'],
    } as never;
    const wire = webhookToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolConfigOutputResponse.parseOrThrow(wire);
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
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      apiSchema: {
        requestHeaders: { key: 'test-value' },
        url: 'test-value',
        method: 'GET',
        pathParamsSchema: {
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
        queryParamsSchema: {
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
          required: ['test-value'],
        },
        requestBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseFilter: { filters: ['test-value'] },
        contentType: 'application/json',
        authResolvedParams: ['test-value'],
        authConnection: { authConnectionId: 'test-value' },
      },
      followRedirects: true,
      followRedirectsAllowedDomains: ['test-value'],
    } as never;
    const wire = webhookToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolConfigOutputResponse.parseOrThrow(wire);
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
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      apiSchema: {
        requestHeaders: { key: 'test-value' },
        url: 'test-value',
        method: 'GET',
        pathParamsSchema: {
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
        queryParamsSchema: {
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
          required: ['test-value'],
        },
        requestBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseFilter: { filters: ['test-value'] },
        contentType: 'application/json',
        authResolvedParams: ['test-value'],
        authConnection: { authConnectionId: 'test-value' },
      },
      followRedirects: true,
      followRedirectsAllowedDomains: ['test-value'],
    } as never;
    const wire = webhookToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolConfigOutputResponse.parseOrThrow(wire);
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
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      apiSchema: {
        requestHeaders: { key: 'test-value' },
        url: 'test-value',
        method: 'GET',
        pathParamsSchema: {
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
        queryParamsSchema: {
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
          required: ['test-value'],
        },
        requestBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseFilter: { filters: ['test-value'] },
        contentType: 'application/json',
        authResolvedParams: ['test-value'],
        authConnection: { authConnectionId: 'test-value' },
      },
      followRedirects: true,
      followRedirectsAllowedDomains: ['test-value'],
    } as never;
    const wire = webhookToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolConfigOutputResponse.parseOrThrow(wire);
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
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      apiSchema: {
        requestHeaders: { key: 'test-value' },
        url: 'test-value',
        method: 'GET',
        pathParamsSchema: {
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
        queryParamsSchema: {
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
          required: ['test-value'],
        },
        requestBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseFilter: { filters: ['test-value'] },
        contentType: 'application/json',
        authResolvedParams: ['test-value'],
        authConnection: { authConnectionId: 'test-value' },
      },
      followRedirects: true,
      followRedirectsAllowedDomains: ['test-value'],
    } as never;
    const wire = webhookToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolConfigOutputResponse.parseOrThrow(wire);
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
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      apiSchema: {
        requestHeaders: { key: 'test-value' },
        url: 'test-value',
        method: 'GET',
        pathParamsSchema: {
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
        queryParamsSchema: {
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
          required: ['test-value'],
        },
        requestBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseFilter: { filters: ['test-value'] },
        contentType: 'application/json',
        authResolvedParams: ['test-value'],
        authConnection: { authConnectionId: 'test-value' },
      },
      followRedirects: true,
      followRedirectsAllowedDomains: ['test-value'],
    } as never;
    const wire = webhookToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dynamicVariables', () => {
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
      executionMode: 'immediate',
      apiSchema: {
        requestHeaders: { key: 'test-value' },
        url: 'test-value',
        method: 'GET',
        pathParamsSchema: {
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
        queryParamsSchema: {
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
          required: ['test-value'],
        },
        requestBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseFilter: { filters: ['test-value'] },
        contentType: 'application/json',
        authResolvedParams: ['test-value'],
        authConnection: { authConnectionId: 'test-value' },
      },
      followRedirects: true,
      followRedirectsAllowedDomains: ['test-value'],
    } as never;
    const wire = webhookToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolConfigOutputResponse.parseOrThrow(wire);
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
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      apiSchema: {
        requestHeaders: { key: 'test-value' },
        url: 'test-value',
        method: 'GET',
        pathParamsSchema: {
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
        queryParamsSchema: {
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
          required: ['test-value'],
        },
        requestBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseFilter: { filters: ['test-value'] },
        contentType: 'application/json',
        authResolvedParams: ['test-value'],
        authConnection: { authConnectionId: 'test-value' },
      },
      followRedirects: true,
      followRedirectsAllowedDomains: ['test-value'],
    } as never;
    const wire = webhookToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit followRedirects', () => {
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
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      apiSchema: {
        requestHeaders: { key: 'test-value' },
        url: 'test-value',
        method: 'GET',
        pathParamsSchema: {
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
        queryParamsSchema: {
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
          required: ['test-value'],
        },
        requestBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseFilter: { filters: ['test-value'] },
        contentType: 'application/json',
        authResolvedParams: ['test-value'],
        authConnection: { authConnectionId: 'test-value' },
      },
      followRedirectsAllowedDomains: ['test-value'],
    } as never;
    const wire = webhookToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolConfigOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit followRedirectsAllowedDomains', () => {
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
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      apiSchema: {
        requestHeaders: { key: 'test-value' },
        url: 'test-value',
        method: 'GET',
        pathParamsSchema: {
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
        queryParamsSchema: {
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
          required: ['test-value'],
        },
        requestBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseFilter: { filters: ['test-value'] },
        contentType: 'application/json',
        authResolvedParams: ['test-value'],
        authConnection: { authConnectionId: 'test-value' },
      },
      followRedirects: true,
    } as never;
    const wire = webhookToolConfigOutputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolConfigOutputResponse.parseOrThrow(wire);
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
      dynamicVariables: { dynamicVariablePlaceholders: { key: {} } },
      executionMode: 'immediate',
      apiSchema: {
        requestHeaders: { key: 'test-value' },
        url: 'test-value',
        method: 'GET',
        pathParamsSchema: {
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
        queryParamsSchema: {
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
          required: ['test-value'],
        },
        requestBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseBodySchema: {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
        responseFilter: { filters: ['test-value'] },
        contentType: 'application/json',
        authResolvedParams: ['test-value'],
        authConnection: { authConnectionId: 'test-value' },
      },
      followRedirects: true,
      followRedirectsAllowedDomains: ['test-value'],
    } as unknown;
    expect(() => webhookToolConfigOutputRequest.jsonOrThrow(value)).toThrow();
  });
});
