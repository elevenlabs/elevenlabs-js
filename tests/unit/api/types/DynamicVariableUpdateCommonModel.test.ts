import { describe, it, expect } from '@jest/globals';
import {
  dynamicVariableUpdateCommonModel,
  dynamicVariableUpdateCommonModelRequest,
  dynamicVariableUpdateCommonModelResponse,
} from '../../../../src/api/types/DynamicVariableUpdateCommonModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DynamicVariableUpdateCommonModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      variableName: 'test-value',
      oldValue: 'test-value',
      newValue: 'test-value',
      updatedAt: 1,
      toolName: 'test-value',
      toolRequestId: 'test-value',
    } as never;
    const wire = dynamicVariableUpdateCommonModelRequest.jsonOrThrow(value);
    const roundTripped = dynamicVariableUpdateCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string variableName', () => {
    const value = {
      variableName: 42,
      oldValue: 'test-value',
      newValue: 'test-value',
      updatedAt: 1,
      toolName: 'test-value',
      toolRequestId: 'test-value',
    } as unknown;
    expect(() => dynamicVariableUpdateCommonModelRequest.jsonOrThrow(value)).toThrow();
  });
});
