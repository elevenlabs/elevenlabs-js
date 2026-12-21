import { describe, it, expect } from '@jest/globals';
import {
  startProcedureToolResultSuccessModel,
  startProcedureToolResultSuccessModelRequest,
  startProcedureToolResultSuccessModelResponse,
} from '../../../../src/api/types/StartProcedureToolResultSuccessModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('StartProcedureToolResultSuccessModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      status: 'success',
      procedureId: 'test-value',
      procedureName: 'test-value',
      procedureEntryWorkflowNode: 'test-value',
      procedureReturnWorkflowNode: 'test-value',
      message: 'test-value',
    } as never;
    const wire = startProcedureToolResultSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = startProcedureToolResultSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = {
      procedureId: 'test-value',
      procedureName: 'test-value',
      procedureEntryWorkflowNode: 'test-value',
      procedureReturnWorkflowNode: 'test-value',
      message: 'test-value',
    } as never;
    const wire = startProcedureToolResultSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = startProcedureToolResultSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit procedureEntryWorkflowNode', () => {
    const value = {
      status: 'success',
      procedureId: 'test-value',
      procedureName: 'test-value',
      procedureReturnWorkflowNode: 'test-value',
      message: 'test-value',
    } as never;
    const wire = startProcedureToolResultSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = startProcedureToolResultSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit procedureReturnWorkflowNode', () => {
    const value = {
      status: 'success',
      procedureId: 'test-value',
      procedureName: 'test-value',
      procedureEntryWorkflowNode: 'test-value',
      message: 'test-value',
    } as never;
    const wire = startProcedureToolResultSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = startProcedureToolResultSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit message', () => {
    const value = {
      status: 'success',
      procedureId: 'test-value',
      procedureName: 'test-value',
      procedureEntryWorkflowNode: 'test-value',
      procedureReturnWorkflowNode: 'test-value',
    } as never;
    const wire = startProcedureToolResultSuccessModelRequest.jsonOrThrow(value);
    const roundTripped = startProcedureToolResultSuccessModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string procedureId', () => {
    const value = {
      status: 'success',
      procedureId: 42,
      procedureName: 'test-value',
      procedureEntryWorkflowNode: 'test-value',
      procedureReturnWorkflowNode: 'test-value',
      message: 'test-value',
    } as unknown;
    expect(() => startProcedureToolResultSuccessModelRequest.jsonOrThrow(value)).toThrow();
  });
});
