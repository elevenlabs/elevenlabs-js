import { describe, it, expect } from '@jest/globals';
import {
  workflowEdgeModelInputBackwardCondition,
  workflowEdgeModelInputBackwardConditionRequest,
  workflowEdgeModelInputBackwardConditionResponse,
} from '../../../../src/api/types/WorkflowEdgeModelInputBackwardCondition';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowEdgeModelInputBackwardCondition', () => {
  it('accepts branch: WorkflowUnconditionalModelInput', () => {
    const value = { label: 'test-value', type: 'unconditional' } as never;
    expect(() =>
      workflowEdgeModelInputBackwardConditionResponse.parseOrThrow(
        workflowEdgeModelInputBackwardConditionRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowLlmConditionModelInput', () => {
    const value = { label: 'test-value', condition: 'test-value', type: 'llm' } as never;
    expect(() =>
      workflowEdgeModelInputBackwardConditionResponse.parseOrThrow(
        workflowEdgeModelInputBackwardConditionRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowResultConditionModelInput', () => {
    const value = { label: 'test-value', successful: true, type: 'result' } as never;
    expect(() =>
      workflowEdgeModelInputBackwardConditionResponse.parseOrThrow(
        workflowEdgeModelInputBackwardConditionRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowExpressionConditionModelInput', () => {
    const value = {
      label: 'test-value',
      expression: { value: 'test-value', type: 'string_literal' },
      type: 'expression',
    } as never;
    expect(() =>
      workflowEdgeModelInputBackwardConditionResponse.parseOrThrow(
        workflowEdgeModelInputBackwardConditionRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
