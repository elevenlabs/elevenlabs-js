import { describe, it, expect } from '@jest/globals';
import {
  objectJsonSchemaPropertyInputAdditionalProperties,
  objectJsonSchemaPropertyInputAdditionalPropertiesRequest,
  objectJsonSchemaPropertyInputAdditionalPropertiesResponse,
} from '../../../../src/api/types/ObjectJsonSchemaPropertyInputAdditionalProperties';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ObjectJsonSchemaPropertyInputAdditionalProperties', () => {
  it('accepts branch: LiteralJsonSchemaProperty', () => {
    const value = {
      type: 'boolean',
      description: 'test-value',
      enum: ['test-value'],
      isSystemProvided: true,
      dynamicVariable: 'test-value',
      allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
      allowedValuesDynamicVariable: 'test-value',
      constantValue: 'test-value',
      isOmitted: true,
    } as never;
    expect(() =>
      objectJsonSchemaPropertyInputAdditionalPropertiesResponse.parseOrThrow(
        objectJsonSchemaPropertyInputAdditionalPropertiesRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ObjectJsonSchemaPropertyInput', () => {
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
    } as never;
    expect(() =>
      objectJsonSchemaPropertyInputAdditionalPropertiesResponse.parseOrThrow(
        objectJsonSchemaPropertyInputAdditionalPropertiesRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ArrayJsonSchemaPropertyInput', () => {
    const value = {
      propertyKind: 'array',
      description: 'test-value',
      dynamicVariable: 'test-value',
      constantValue: [{}],
      isOmitted: true,
      type: 'array',
      items: {
        type: 'boolean',
        description: 'test-value',
        enum: ['test-value'],
        isSystemProvided: true,
        dynamicVariable: 'test-value',
        allowedValuesDynamicVariable: 'test-value',
        isOmitted: true,
      },
    } as never;
    expect(() =>
      objectJsonSchemaPropertyInputAdditionalPropertiesResponse.parseOrThrow(
        objectJsonSchemaPropertyInputAdditionalPropertiesRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: AnyOfJsonSchemaPropertyInput', () => {
    const value = {
      anyOf: [
        {
          description: 'test-value',
          dynamicVariable: 'test-value',
          constantValue: { key: {} },
          isOmitted: true,
          required: ['test-value'],
        },
      ],
      discriminator: 'test-value',
      description: 'test-value',
    } as never;
    expect(() =>
      objectJsonSchemaPropertyInputAdditionalPropertiesResponse.parseOrThrow(
        objectJsonSchemaPropertyInputAdditionalPropertiesRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
