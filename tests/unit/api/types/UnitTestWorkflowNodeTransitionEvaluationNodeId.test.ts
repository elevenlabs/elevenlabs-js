import { describe, it, expect } from '@jest/globals';
import {
  unitTestWorkflowNodeTransitionEvaluationNodeId,
  unitTestWorkflowNodeTransitionEvaluationNodeIdRequest,
  unitTestWorkflowNodeTransitionEvaluationNodeIdResponse,
} from '../../../../src/api/types/UnitTestWorkflowNodeTransitionEvaluationNodeId';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UnitTestWorkflowNodeTransitionEvaluationNodeId', () => {
  it('round-trips fully populated', () => {
    const value = { type: 'node_id', agentId: 'test-value', targetNodeId: 'test-value' } as never;
    const wire = unitTestWorkflowNodeTransitionEvaluationNodeIdRequest.jsonOrThrow(value);
    const roundTripped = unitTestWorkflowNodeTransitionEvaluationNodeIdResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = { agentId: 'test-value', targetNodeId: 'test-value' } as never;
    const wire = unitTestWorkflowNodeTransitionEvaluationNodeIdRequest.jsonOrThrow(value);
    const roundTripped = unitTestWorkflowNodeTransitionEvaluationNodeIdResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string agentId', () => {
    const value = { type: 'node_id', agentId: 42, targetNodeId: 'test-value' } as unknown;
    expect(() =>
      unitTestWorkflowNodeTransitionEvaluationNodeIdRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
