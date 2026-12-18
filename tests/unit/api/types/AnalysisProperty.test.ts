import { describe, it, expect } from '@jest/globals';
import {
  analysisProperty,
  analysisPropertyRequest,
  analysisPropertyResponse,
} from '../../../../src/api/types/AnalysisProperty';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AnalysisProperty', () => {
  it('round-trips fully populated', () => {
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
      name: 'test-value',
      llm: 'gpt-4o-mini',
    } as never;
    const wire = analysisPropertyRequest.jsonOrThrow(value);
    const roundTripped = analysisPropertyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit description', () => {
    const value = {
      type: 'boolean',
      enum: ['test-value'],
      isSystemProvided: true,
      dynamicVariable: 'test-value',
      allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
      allowedValuesDynamicVariable: 'test-value',
      constantValue: 'test-value',
      isOmitted: true,
      name: 'test-value',
      llm: 'gpt-4o-mini',
    } as never;
    const wire = analysisPropertyRequest.jsonOrThrow(value);
    const roundTripped = analysisPropertyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enum', () => {
    const value = {
      type: 'boolean',
      description: 'test-value',
      isSystemProvided: true,
      dynamicVariable: 'test-value',
      allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
      allowedValuesDynamicVariable: 'test-value',
      constantValue: 'test-value',
      isOmitted: true,
      name: 'test-value',
      llm: 'gpt-4o-mini',
    } as never;
    const wire = analysisPropertyRequest.jsonOrThrow(value);
    const roundTripped = analysisPropertyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isSystemProvided', () => {
    const value = {
      type: 'boolean',
      description: 'test-value',
      enum: ['test-value'],
      dynamicVariable: 'test-value',
      allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
      allowedValuesDynamicVariable: 'test-value',
      constantValue: 'test-value',
      isOmitted: true,
      name: 'test-value',
      llm: 'gpt-4o-mini',
    } as never;
    const wire = analysisPropertyRequest.jsonOrThrow(value);
    const roundTripped = analysisPropertyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dynamicVariable', () => {
    const value = {
      type: 'boolean',
      description: 'test-value',
      enum: ['test-value'],
      isSystemProvided: true,
      allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
      allowedValuesDynamicVariable: 'test-value',
      constantValue: 'test-value',
      isOmitted: true,
      name: 'test-value',
      llm: 'gpt-4o-mini',
    } as never;
    const wire = analysisPropertyRequest.jsonOrThrow(value);
    const roundTripped = analysisPropertyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit allowedValues', () => {
    const value = {
      type: 'boolean',
      description: 'test-value',
      enum: ['test-value'],
      isSystemProvided: true,
      dynamicVariable: 'test-value',
      allowedValuesDynamicVariable: 'test-value',
      constantValue: 'test-value',
      isOmitted: true,
      name: 'test-value',
      llm: 'gpt-4o-mini',
    } as never;
    const wire = analysisPropertyRequest.jsonOrThrow(value);
    const roundTripped = analysisPropertyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit allowedValuesDynamicVariable', () => {
    const value = {
      type: 'boolean',
      description: 'test-value',
      enum: ['test-value'],
      isSystemProvided: true,
      dynamicVariable: 'test-value',
      allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
      constantValue: 'test-value',
      isOmitted: true,
      name: 'test-value',
      llm: 'gpt-4o-mini',
    } as never;
    const wire = analysisPropertyRequest.jsonOrThrow(value);
    const roundTripped = analysisPropertyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit constantValue', () => {
    const value = {
      type: 'boolean',
      description: 'test-value',
      enum: ['test-value'],
      isSystemProvided: true,
      dynamicVariable: 'test-value',
      allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
      allowedValuesDynamicVariable: 'test-value',
      isOmitted: true,
      name: 'test-value',
      llm: 'gpt-4o-mini',
    } as never;
    const wire = analysisPropertyRequest.jsonOrThrow(value);
    const roundTripped = analysisPropertyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isOmitted', () => {
    const value = {
      type: 'boolean',
      description: 'test-value',
      enum: ['test-value'],
      isSystemProvided: true,
      dynamicVariable: 'test-value',
      allowedValues: { dynamicVariable: 'test-value', skipIfMissing: true },
      allowedValuesDynamicVariable: 'test-value',
      constantValue: 'test-value',
      name: 'test-value',
      llm: 'gpt-4o-mini',
    } as never;
    const wire = analysisPropertyRequest.jsonOrThrow(value);
    const roundTripped = analysisPropertyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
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
      llm: 'gpt-4o-mini',
    } as never;
    const wire = analysisPropertyRequest.jsonOrThrow(value);
    const roundTripped = analysisPropertyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit llm', () => {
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
      name: 'test-value',
    } as never;
    const wire = analysisPropertyRequest.jsonOrThrow(value);
    const roundTripped = analysisPropertyResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
