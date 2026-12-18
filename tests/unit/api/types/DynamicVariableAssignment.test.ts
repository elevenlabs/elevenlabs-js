import { describe, it, expect } from '@jest/globals';
import {
  dynamicVariableAssignment,
  dynamicVariableAssignmentRequest,
  dynamicVariableAssignmentResponse,
} from '../../../../src/api/types/DynamicVariableAssignment';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DynamicVariableAssignment', () => {
  it('round-trips fully populated', () => {
    const value = {
      source: 'response',
      dynamicVariable: 'test-value',
      valuePath: 'test-value',
      sanitize: true,
      preserveNativeType: true,
    } as never;
    const wire = dynamicVariableAssignmentRequest.jsonOrThrow(value);
    const roundTripped = dynamicVariableAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit source', () => {
    const value = {
      dynamicVariable: 'test-value',
      valuePath: 'test-value',
      sanitize: true,
      preserveNativeType: true,
    } as never;
    const wire = dynamicVariableAssignmentRequest.jsonOrThrow(value);
    const roundTripped = dynamicVariableAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sanitize', () => {
    const value = {
      source: 'response',
      dynamicVariable: 'test-value',
      valuePath: 'test-value',
      preserveNativeType: true,
    } as never;
    const wire = dynamicVariableAssignmentRequest.jsonOrThrow(value);
    const roundTripped = dynamicVariableAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit preserveNativeType', () => {
    const value = {
      source: 'response',
      dynamicVariable: 'test-value',
      valuePath: 'test-value',
      sanitize: true,
    } as never;
    const wire = dynamicVariableAssignmentRequest.jsonOrThrow(value);
    const roundTripped = dynamicVariableAssignmentResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string dynamicVariable', () => {
    const value = {
      source: 'response',
      dynamicVariable: 42,
      valuePath: 'test-value',
      sanitize: true,
      preserveNativeType: true,
    } as unknown;
    expect(() => dynamicVariableAssignmentRequest.jsonOrThrow(value)).toThrow();
  });
});
