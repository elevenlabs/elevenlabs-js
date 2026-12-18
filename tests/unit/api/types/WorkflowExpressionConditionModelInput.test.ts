import { describe, it, expect } from '@jest/globals';
import {
  workflowExpressionConditionModelInput,
  workflowExpressionConditionModelInputRequest,
  workflowExpressionConditionModelInputResponse,
} from '../../../../src/api/types/WorkflowExpressionConditionModelInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowExpressionConditionModelInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      label: 'test-value',
      expression: { value: 'test-value', type: 'string_literal' },
    } as never;
    const wire = workflowExpressionConditionModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowExpressionConditionModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit label', () => {
    const value = { expression: { value: 'test-value', type: 'string_literal' } } as never;
    const wire = workflowExpressionConditionModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowExpressionConditionModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
