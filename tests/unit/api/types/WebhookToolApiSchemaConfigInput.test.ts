import { describe, it, expect } from '@jest/globals';
import {
  webhookToolApiSchemaConfigInput,
  webhookToolApiSchemaConfigInputRequest,
  webhookToolApiSchemaConfigInputResponse,
} from '../../../../src/api/types/WebhookToolApiSchemaConfigInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WebhookToolApiSchemaConfigInput', () => {
  it('round-trips fully populated', () => {
    const value = {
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
          allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
          allowedValuesDynamicVariable: 'test-value',
          constantValue: 'test-value',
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
        propertyKind: 'array',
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
      responseBodySchema: {
        propertyKind: 'array',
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
      responseFilter: { mode: 'all', filters: ['test-value'], contentType: 'application/json' },
      contentType: 'application/json',
      authResolvedParams: ['test-value'],
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = webhookToolApiSchemaConfigInputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolApiSchemaConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requestHeaders', () => {
    const value = {
      url: 'test-value',
      method: 'GET',
      pathParamsSchema: {
        key: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
          allowedValuesDynamicVariable: 'test-value',
          constantValue: 'test-value',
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
        propertyKind: 'array',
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
      responseBodySchema: {
        propertyKind: 'array',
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
      responseFilter: { mode: 'all', filters: ['test-value'], contentType: 'application/json' },
      contentType: 'application/json',
      authResolvedParams: ['test-value'],
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = webhookToolApiSchemaConfigInputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolApiSchemaConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit method', () => {
    const value = {
      requestHeaders: { key: 'test-value' },
      url: 'test-value',
      pathParamsSchema: {
        key: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
          allowedValuesDynamicVariable: 'test-value',
          constantValue: 'test-value',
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
        propertyKind: 'array',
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
      responseBodySchema: {
        propertyKind: 'array',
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
      responseFilter: { mode: 'all', filters: ['test-value'], contentType: 'application/json' },
      contentType: 'application/json',
      authResolvedParams: ['test-value'],
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = webhookToolApiSchemaConfigInputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolApiSchemaConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pathParamsSchema', () => {
    const value = {
      requestHeaders: { key: 'test-value' },
      url: 'test-value',
      method: 'GET',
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
        propertyKind: 'array',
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
      responseBodySchema: {
        propertyKind: 'array',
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
      responseFilter: { mode: 'all', filters: ['test-value'], contentType: 'application/json' },
      contentType: 'application/json',
      authResolvedParams: ['test-value'],
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = webhookToolApiSchemaConfigInputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolApiSchemaConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit queryParamsSchema', () => {
    const value = {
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
          allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
          allowedValuesDynamicVariable: 'test-value',
          constantValue: 'test-value',
          isOmitted: true,
        },
      },
      requestBodySchema: {
        propertyKind: 'array',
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
      responseBodySchema: {
        propertyKind: 'array',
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
      responseFilter: { mode: 'all', filters: ['test-value'], contentType: 'application/json' },
      contentType: 'application/json',
      authResolvedParams: ['test-value'],
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = webhookToolApiSchemaConfigInputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolApiSchemaConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requestBodySchema', () => {
    const value = {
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
          allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
          allowedValuesDynamicVariable: 'test-value',
          constantValue: 'test-value',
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
      responseBodySchema: {
        propertyKind: 'array',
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
      responseFilter: { mode: 'all', filters: ['test-value'], contentType: 'application/json' },
      contentType: 'application/json',
      authResolvedParams: ['test-value'],
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = webhookToolApiSchemaConfigInputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolApiSchemaConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit responseBodySchema', () => {
    const value = {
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
          allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
          allowedValuesDynamicVariable: 'test-value',
          constantValue: 'test-value',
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
        propertyKind: 'array',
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
      responseFilter: { mode: 'all', filters: ['test-value'], contentType: 'application/json' },
      contentType: 'application/json',
      authResolvedParams: ['test-value'],
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = webhookToolApiSchemaConfigInputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolApiSchemaConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit responseFilter', () => {
    const value = {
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
          allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
          allowedValuesDynamicVariable: 'test-value',
          constantValue: 'test-value',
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
        propertyKind: 'array',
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
      responseBodySchema: {
        propertyKind: 'array',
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
      contentType: 'application/json',
      authResolvedParams: ['test-value'],
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = webhookToolApiSchemaConfigInputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolApiSchemaConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit contentType', () => {
    const value = {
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
          allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
          allowedValuesDynamicVariable: 'test-value',
          constantValue: 'test-value',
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
        propertyKind: 'array',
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
      responseBodySchema: {
        propertyKind: 'array',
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
      responseFilter: { mode: 'all', filters: ['test-value'], contentType: 'application/json' },
      authResolvedParams: ['test-value'],
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = webhookToolApiSchemaConfigInputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolApiSchemaConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit authResolvedParams', () => {
    const value = {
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
          allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
          allowedValuesDynamicVariable: 'test-value',
          constantValue: 'test-value',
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
        propertyKind: 'array',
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
      responseBodySchema: {
        propertyKind: 'array',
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
      responseFilter: { mode: 'all', filters: ['test-value'], contentType: 'application/json' },
      contentType: 'application/json',
      authConnection: { authConnectionId: 'test-value' },
    } as never;
    const wire = webhookToolApiSchemaConfigInputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolApiSchemaConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit authConnection', () => {
    const value = {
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
          allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
          allowedValuesDynamicVariable: 'test-value',
          constantValue: 'test-value',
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
        propertyKind: 'array',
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
      responseBodySchema: {
        propertyKind: 'array',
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
      responseFilter: { mode: 'all', filters: ['test-value'], contentType: 'application/json' },
      contentType: 'application/json',
      authResolvedParams: ['test-value'],
    } as never;
    const wire = webhookToolApiSchemaConfigInputRequest.jsonOrThrow(value);
    const roundTripped = webhookToolApiSchemaConfigInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string url', () => {
    const value = {
      requestHeaders: { key: 'test-value' },
      url: 42,
      method: 'GET',
      pathParamsSchema: {
        key: {
          type: 'boolean',
          description: 'test-value',
          enum: ['test-value'],
          isSystemProvided: true,
          dynamicVariable: 'test-value',
          allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
          allowedValuesDynamicVariable: 'test-value',
          constantValue: 'test-value',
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
        propertyKind: 'array',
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
      responseBodySchema: {
        propertyKind: 'array',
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
      responseFilter: { mode: 'all', filters: ['test-value'], contentType: 'application/json' },
      contentType: 'application/json',
      authResolvedParams: ['test-value'],
      authConnection: { authConnectionId: 'test-value' },
    } as unknown;
    expect(() => webhookToolApiSchemaConfigInputRequest.jsonOrThrow(value)).toThrow();
  });
});
