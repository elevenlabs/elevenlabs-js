import { describe, it, expect } from '@jest/globals';
import {
  objectJsonSchemaPropertyInput,
  objectJsonSchemaPropertyInputRequest,
  objectJsonSchemaPropertyInputResponse,
} from '../../../../src/api/types/ObjectJsonSchemaPropertyInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ObjectJsonSchemaPropertyInput', () => {
  it('round-trips fully populated', () => {
    const value = {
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
      requiredConstraints: {
        anyOf: [{ required: ['test-value'] }],
        allOf: [{ required: ['test-value'] }],
      },
      additionalProperties: {
        type: 'boolean',
        description: 'test-value',
        enum: ['test-value'],
        isSystemProvided: true,
        dynamicVariable: 'test-value',
        allowedValuesDynamicVariable: 'test-value',
        isOmitted: true,
      },
    } as never;
    const wire = objectJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = objectJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit propertyKind', () => {
    const value = {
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
      requiredConstraints: {
        anyOf: [{ required: ['test-value'] }],
        allOf: [{ required: ['test-value'] }],
      },
      additionalProperties: {
        type: 'boolean',
        description: 'test-value',
        enum: ['test-value'],
        isSystemProvided: true,
        dynamicVariable: 'test-value',
        allowedValuesDynamicVariable: 'test-value',
        isOmitted: true,
      },
    } as never;
    const wire = objectJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = objectJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      propertyKind: 'array',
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
      requiredConstraints: {
        anyOf: [{ required: ['test-value'] }],
        allOf: [{ required: ['test-value'] }],
      },
      additionalProperties: {
        type: 'boolean',
        description: 'test-value',
        enum: ['test-value'],
        isSystemProvided: true,
        dynamicVariable: 'test-value',
        allowedValuesDynamicVariable: 'test-value',
        isOmitted: true,
      },
    } as never;
    const wire = objectJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = objectJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dynamicVariable', () => {
    const value = {
      propertyKind: 'array',
      description: 'test-value',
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
      requiredConstraints: {
        anyOf: [{ required: ['test-value'] }],
        allOf: [{ required: ['test-value'] }],
      },
      additionalProperties: {
        type: 'boolean',
        description: 'test-value',
        enum: ['test-value'],
        isSystemProvided: true,
        dynamicVariable: 'test-value',
        allowedValuesDynamicVariable: 'test-value',
        isOmitted: true,
      },
    } as never;
    const wire = objectJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = objectJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit constantValue', () => {
    const value = {
      propertyKind: 'array',
      description: 'test-value',
      dynamicVariable: 'test-value',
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
      requiredConstraints: {
        anyOf: [{ required: ['test-value'] }],
        allOf: [{ required: ['test-value'] }],
      },
      additionalProperties: {
        type: 'boolean',
        description: 'test-value',
        enum: ['test-value'],
        isSystemProvided: true,
        dynamicVariable: 'test-value',
        allowedValuesDynamicVariable: 'test-value',
        isOmitted: true,
      },
    } as never;
    const wire = objectJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = objectJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isOmitted', () => {
    const value = {
      propertyKind: 'array',
      description: 'test-value',
      dynamicVariable: 'test-value',
      constantValue: { key: {} },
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
      requiredConstraints: {
        anyOf: [{ required: ['test-value'] }],
        allOf: [{ required: ['test-value'] }],
      },
      additionalProperties: {
        type: 'boolean',
        description: 'test-value',
        enum: ['test-value'],
        isSystemProvided: true,
        dynamicVariable: 'test-value',
        allowedValuesDynamicVariable: 'test-value',
        isOmitted: true,
      },
    } as never;
    const wire = objectJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = objectJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      propertyKind: 'array',
      description: 'test-value',
      dynamicVariable: 'test-value',
      constantValue: { key: {} },
      isOmitted: true,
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
      requiredConstraints: {
        anyOf: [{ required: ['test-value'] }],
        allOf: [{ required: ['test-value'] }],
      },
      additionalProperties: {
        type: 'boolean',
        description: 'test-value',
        enum: ['test-value'],
        isSystemProvided: true,
        dynamicVariable: 'test-value',
        allowedValuesDynamicVariable: 'test-value',
        isOmitted: true,
      },
    } as never;
    const wire = objectJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = objectJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit required', () => {
    const value = {
      propertyKind: 'array',
      description: 'test-value',
      dynamicVariable: 'test-value',
      constantValue: { key: {} },
      isOmitted: true,
      type: 'object',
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
      requiredConstraints: {
        anyOf: [{ required: ['test-value'] }],
        allOf: [{ required: ['test-value'] }],
      },
      additionalProperties: {
        type: 'boolean',
        description: 'test-value',
        enum: ['test-value'],
        isSystemProvided: true,
        dynamicVariable: 'test-value',
        allowedValuesDynamicVariable: 'test-value',
        isOmitted: true,
      },
    } as never;
    const wire = objectJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = objectJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit properties', () => {
    const value = {
      propertyKind: 'array',
      description: 'test-value',
      dynamicVariable: 'test-value',
      constantValue: { key: {} },
      isOmitted: true,
      type: 'object',
      required: ['test-value'],
      requiredConstraints: {
        anyOf: [{ required: ['test-value'] }],
        allOf: [{ required: ['test-value'] }],
      },
      additionalProperties: {
        type: 'boolean',
        description: 'test-value',
        enum: ['test-value'],
        isSystemProvided: true,
        dynamicVariable: 'test-value',
        allowedValuesDynamicVariable: 'test-value',
        isOmitted: true,
      },
    } as never;
    const wire = objectJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = objectJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requiredConstraints', () => {
    const value = {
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
      additionalProperties: {
        type: 'boolean',
        description: 'test-value',
        enum: ['test-value'],
        isSystemProvided: true,
        dynamicVariable: 'test-value',
        allowedValuesDynamicVariable: 'test-value',
        isOmitted: true,
      },
    } as never;
    const wire = objectJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = objectJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit additionalProperties', () => {
    const value = {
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
      requiredConstraints: {
        anyOf: [{ required: ['test-value'] }],
        allOf: [{ required: ['test-value'] }],
      },
    } as never;
    const wire = objectJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = objectJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
