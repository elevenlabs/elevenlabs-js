import { describe, it, expect } from '@jest/globals';
import {
  workflowToolResponseModelOutputStepsItem,
  workflowToolResponseModelOutputStepsItemRequest,
  workflowToolResponseModelOutputStepsItemResponse,
} from '../../../../src/api/types/WorkflowToolResponseModelOutputStepsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowToolResponseModelOutputStepsItem', () => {
  it('accepts branch: WorkflowToolEdgeStepModel', () => {
    const value = {
      stepLatencySecs: 1,
      edgeId: 'test-value',
      targetNodeId: 'test-value',
      type: 'edge',
    } as never;
    expect(() =>
      workflowToolResponseModelOutputStepsItemResponse.parseOrThrow(
        workflowToolResponseModelOutputStepsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowToolNestedToolsStepModelOutput', () => {
    const value = {
      stepLatencySecs: 1,
      nodeId: 'test-value',
      requests: [
        {
          requestId: 'test-value',
          toolName: 'test-value',
          toolId: 'test-value',
          paramsAsJson: 'test-value',
          toolHasBeenCalled: true,
        },
      ],
      results: [
        {
          requestId: 'test-value',
          toolName: 'test-value',
          toolId: 'test-value',
          resultValue: 'test-value',
          isError: true,
          isBlocked: true,
          toolHasBeenCalled: true,
          toolLatencySecs: 1,
          errorType: 'test-value',
          rawErrorMessage: 'test-value',
        },
      ],
      isSuccessful: true,
      type: 'nested_tools',
    } as never;
    expect(() =>
      workflowToolResponseModelOutputStepsItemResponse.parseOrThrow(
        workflowToolResponseModelOutputStepsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: WorkflowToolMaxIterationsExceededStepModel', () => {
    const value = {
      stepLatencySecs: 1,
      maxIterations: 1,
      type: 'max_iterations_exceeded',
    } as never;
    expect(() =>
      workflowToolResponseModelOutputStepsItemResponse.parseOrThrow(
        workflowToolResponseModelOutputStepsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
