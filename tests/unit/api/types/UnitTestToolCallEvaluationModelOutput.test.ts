import { describe, it, expect } from '@jest/globals';
import {
  unitTestToolCallEvaluationModelOutput,
  unitTestToolCallEvaluationModelOutputRequest,
  unitTestToolCallEvaluationModelOutputResponse,
} from '../../../../src/api/types/UnitTestToolCallEvaluationModelOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UnitTestToolCallEvaluationModelOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      parameters: [{ eval: { type: 'llm', description: 'test-value' }, path: 'test-value' }],
      referencedTool: { id: 'test-value', type: 'system' },
      verifyAbsence: true,
      workflowNodeTransition: {
        type: 'node_id',
        agentId: 'test-value',
        targetNodeId: 'test-value',
      },
      guardrailTrigger: { type: 'any' },
    } as never;
    const wire = unitTestToolCallEvaluationModelOutputRequest.jsonOrThrow(value);
    const roundTripped = unitTestToolCallEvaluationModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parameters', () => {
    const value = {
      referencedTool: { id: 'test-value', type: 'system' },
      verifyAbsence: true,
      workflowNodeTransition: {
        type: 'node_id',
        agentId: 'test-value',
        targetNodeId: 'test-value',
      },
      guardrailTrigger: { type: 'any' },
    } as never;
    const wire = unitTestToolCallEvaluationModelOutputRequest.jsonOrThrow(value);
    const roundTripped = unitTestToolCallEvaluationModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit referencedTool', () => {
    const value = {
      parameters: [{ eval: { type: 'llm', description: 'test-value' }, path: 'test-value' }],
      verifyAbsence: true,
      workflowNodeTransition: {
        type: 'node_id',
        agentId: 'test-value',
        targetNodeId: 'test-value',
      },
      guardrailTrigger: { type: 'any' },
    } as never;
    const wire = unitTestToolCallEvaluationModelOutputRequest.jsonOrThrow(value);
    const roundTripped = unitTestToolCallEvaluationModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit verifyAbsence', () => {
    const value = {
      parameters: [{ eval: { type: 'llm', description: 'test-value' }, path: 'test-value' }],
      referencedTool: { id: 'test-value', type: 'system' },
      workflowNodeTransition: {
        type: 'node_id',
        agentId: 'test-value',
        targetNodeId: 'test-value',
      },
      guardrailTrigger: { type: 'any' },
    } as never;
    const wire = unitTestToolCallEvaluationModelOutputRequest.jsonOrThrow(value);
    const roundTripped = unitTestToolCallEvaluationModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit workflowNodeTransition', () => {
    const value = {
      parameters: [{ eval: { type: 'llm', description: 'test-value' }, path: 'test-value' }],
      referencedTool: { id: 'test-value', type: 'system' },
      verifyAbsence: true,
      guardrailTrigger: { type: 'any' },
    } as never;
    const wire = unitTestToolCallEvaluationModelOutputRequest.jsonOrThrow(value);
    const roundTripped = unitTestToolCallEvaluationModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit guardrailTrigger', () => {
    const value = {
      parameters: [{ eval: { type: 'llm', description: 'test-value' }, path: 'test-value' }],
      referencedTool: { id: 'test-value', type: 'system' },
      verifyAbsence: true,
      workflowNodeTransition: {
        type: 'node_id',
        agentId: 'test-value',
        targetNodeId: 'test-value',
      },
    } as never;
    const wire = unitTestToolCallEvaluationModelOutputRequest.jsonOrThrow(value);
    const roundTripped = unitTestToolCallEvaluationModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
