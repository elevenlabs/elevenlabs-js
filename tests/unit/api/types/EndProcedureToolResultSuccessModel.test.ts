import { describe, it, expect } from '@jest/globals';
import {
  endProcedureToolResultSuccessModel,
  endProcedureToolResultSuccessModelRequest,
  endProcedureToolResultSuccessModelResponse,
} from '../../../../src/api/types/EndProcedureToolResultSuccessModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('EndProcedureToolResultSuccessModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      status: 'success',
      procedureId: 'test-value',
      procedureName: 'test-value',
      completionBehavior: 'continue',
      message: 'test-value',
    } as never;
    const wire = endProcedureToolResultSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = endProcedureToolResultSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = {
      procedureId: 'test-value',
      procedureName: 'test-value',
      completionBehavior: 'continue',
      message: 'test-value',
    } as never;
    const wire = endProcedureToolResultSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = endProcedureToolResultSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit completionBehavior', () => {
    const value = {
      status: 'success',
      procedureId: 'test-value',
      procedureName: 'test-value',
      message: 'test-value',
    } as never;
    const wire = endProcedureToolResultSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = endProcedureToolResultSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit message', () => {
    const value = {
      status: 'success',
      procedureId: 'test-value',
      procedureName: 'test-value',
      completionBehavior: 'continue',
    } as never;
    const wire = endProcedureToolResultSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = endProcedureToolResultSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string procedureId', () => {
    const value = {
      status: 'success',
      procedureId: 42,
      procedureName: 'test-value',
      completionBehavior: 'continue',
      message: 'test-value',
    } as unknown;
    expect(() => endProcedureToolResultSuccessModelRequest.jsonOrThrow(value)).toThrow();
  });
});
