import { describe, it, expect } from '@jest/globals';
import {
  arrayJsonSchemaPropertyInput,
  arrayJsonSchemaPropertyInputRequest,
  arrayJsonSchemaPropertyInputResponse,
} from '../../../../src/api/types/ArrayJsonSchemaPropertyInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ArrayJsonSchemaPropertyInput', () => {
  it('round-trips fully populated', () => {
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
    const wire = arrayJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = arrayJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit propertyKind', () => {
    const value = {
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
    const wire = arrayJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = arrayJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      propertyKind: 'array',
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
    const wire = arrayJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = arrayJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dynamicVariable', () => {
    const value = {
      propertyKind: 'array',
      description: 'test-value',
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
    const wire = arrayJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = arrayJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit constantValue', () => {
    const value = {
      propertyKind: 'array',
      description: 'test-value',
      dynamicVariable: 'test-value',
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
    const wire = arrayJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = arrayJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isOmitted', () => {
    const value = {
      propertyKind: 'array',
      description: 'test-value',
      dynamicVariable: 'test-value',
      constantValue: [{}],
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
    const wire = arrayJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = arrayJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      propertyKind: 'array',
      description: 'test-value',
      dynamicVariable: 'test-value',
      constantValue: [{}],
      isOmitted: true,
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
    const wire = arrayJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = arrayJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit items', () => {
    const value = {
      propertyKind: 'array',
      description: 'test-value',
      dynamicVariable: 'test-value',
      constantValue: [{}],
      isOmitted: true,
      type: 'array',
    } as never;
    const wire = arrayJsonSchemaPropertyInputRequest.jsonOrThrow(value);
    const roundTripped = arrayJsonSchemaPropertyInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
