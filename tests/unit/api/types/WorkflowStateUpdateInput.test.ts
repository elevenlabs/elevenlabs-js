import { describe, it, expect } from '@jest/globals';
import {
  workflowStateUpdateInput,
  workflowStateUpdateInputRequest,
  workflowStateUpdateInputResponse,
} from '../../../../src/api/types/WorkflowStateUpdateInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowStateUpdateInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      type: 'dynamic_variable',
      variableName: 'test-value',
      expression: { value: 'test-value', type: 'string_literal' },
      required: true,
    } as never;
    const wire = workflowStateUpdateInputRequest.jsonOrThrow(value);
    const roundTripped = workflowStateUpdateInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      variableName: 'test-value',
      expression: { value: 'test-value', type: 'string_literal' },
      required: true,
    } as never;
    const wire = workflowStateUpdateInputRequest.jsonOrThrow(value);
    const roundTripped = workflowStateUpdateInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit required', () => {
    const value = {
      type: 'dynamic_variable',
      variableName: 'test-value',
      expression: { value: 'test-value', type: 'string_literal' },
    } as never;
    const wire = workflowStateUpdateInputRequest.jsonOrThrow(value);
    const roundTripped = workflowStateUpdateInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string variableName', () => {
    const value = {
      type: 'dynamic_variable',
      variableName: 42,
      expression: { value: 'test-value', type: 'string_literal' },
      required: true,
    } as unknown;
    expect(() => workflowStateUpdateInputRequest.jsonOrThrow(value)).toThrow();
  });
});
