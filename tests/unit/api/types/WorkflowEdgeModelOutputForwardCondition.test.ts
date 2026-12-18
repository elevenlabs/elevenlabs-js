import { describe, it, expect } from '@jest/globals';
import {
  workflowEdgeModelOutputForwardCondition,
  workflowEdgeModelOutputForwardConditionRequest,
  workflowEdgeModelOutputForwardConditionResponse,
} from '../../../../src/api/types/WorkflowEdgeModelOutputForwardCondition';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowEdgeModelOutputForwardCondition', () => {
  it('accepts branch: WorkflowUnconditionalModelOutput', () => {
    const value = { label: 'test-value', type: 'unconditional' } as never;
    expect(() =>
      workflowEdgeModelOutputForwardConditionResponse.parseOrThrow(
        workflowEdgeModelOutputForwardConditionRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowLlmConditionModelOutput', () => {
    const value = { label: 'test-value', type: 'llm', condition: 'test-value' } as never;
    expect(() =>
      workflowEdgeModelOutputForwardConditionResponse.parseOrThrow(
        workflowEdgeModelOutputForwardConditionRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowResultConditionModelOutput', () => {
    const value = { label: 'test-value', type: 'result', successful: true } as never;
    expect(() =>
      workflowEdgeModelOutputForwardConditionResponse.parseOrThrow(
        workflowEdgeModelOutputForwardConditionRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowExpressionConditionModelOutput', () => {
    const value = {
      label: 'test-value',
      type: 'expression',
      expression: { type: 'string_literal', value: 'test-value' },
    } as never;
    expect(() =>
      workflowEdgeModelOutputForwardConditionResponse.parseOrThrow(
        workflowEdgeModelOutputForwardConditionRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
