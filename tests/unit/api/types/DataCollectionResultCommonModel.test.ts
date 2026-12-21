import { describe, it, expect } from '@jest/globals';
import {
  dataCollectionResultCommonModel,
  dataCollectionResultCommonModelRequest,
  dataCollectionResultCommonModelResponse,
} from '../../../../src/api/types/DataCollectionResultCommonModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DataCollectionResultCommonModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      dataCollectionId: 'test-value',
      name: 'test-value',
      value: {},
      jsonSchema: {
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
      rationale: 'test-value',
    } as never;
    const wire = dataCollectionResultCommonModelRequest.jsonOrThrow(value);
    const roundTripped = dataCollectionResultCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = {
      dataCollectionId: 'test-value',
      value: {},
      jsonSchema: {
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
      rationale: 'test-value',
    } as never;
    const wire = dataCollectionResultCommonModelRequest.jsonOrThrow(value);
    const roundTripped = dataCollectionResultCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit value', () => {
    const value = {
      dataCollectionId: 'test-value',
      name: 'test-value',
      jsonSchema: {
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
      rationale: 'test-value',
    } as never;
    const wire = dataCollectionResultCommonModelRequest.jsonOrThrow(value);
    const roundTripped = dataCollectionResultCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit jsonSchema', () => {
    const value = {
      dataCollectionId: 'test-value',
      name: 'test-value',
      value: {},
      rationale: 'test-value',
    } as never;
    const wire = dataCollectionResultCommonModelRequest.jsonOrThrow(value);
    const roundTripped = dataCollectionResultCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string dataCollectionId', () => {
    const value = {
      dataCollectionId: 42,
      name: 'test-value',
      value: {},
      jsonSchema: {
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
      rationale: 'test-value',
    } as unknown;
    expect(() => dataCollectionResultCommonModelRequest.jsonOrThrow(value)).toThrow();
  });
});
