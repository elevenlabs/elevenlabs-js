import { describe, it, expect } from '@jest/globals';
import {
  agentWorkflowRequestModel,
  agentWorkflowRequestModelRequest,
  agentWorkflowRequestModelResponse,
} from '../../../../src/api/types/AgentWorkflowRequestModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentWorkflowRequestModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      edges: {
        key: {
          source: 'test-value',
          target: 'test-value',
          forwardCondition: { label: 'test-value', type: 'unconditional' },
          backwardCondition: { label: 'test-value', type: 'unconditional' },
          reroutes: [{ x: 1, y: 1 }],
        },
      },
      nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
      preventSubagentLoops: true,
    } as never;
    const wire = agentWorkflowRequestModelRequest.jsonOrThrow(value);
    const roundTripped = agentWorkflowRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit edges', () => {
    const value = {
      nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
      preventSubagentLoops: true,
    } as never;
    const wire = agentWorkflowRequestModelRequest.jsonOrThrow(value);
    const roundTripped = agentWorkflowRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nodes', () => {
    const value = {
      edges: {
        key: {
          source: 'test-value',
          target: 'test-value',
          forwardCondition: { label: 'test-value', type: 'unconditional' },
          backwardCondition: { label: 'test-value', type: 'unconditional' },
          reroutes: [{ x: 1, y: 1 }],
        },
      },
      preventSubagentLoops: true,
    } as never;
    const wire = agentWorkflowRequestModelRequest.jsonOrThrow(value);
    const roundTripped = agentWorkflowRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit preventSubagentLoops', () => {
    const value = {
      edges: {
        key: {
          source: 'test-value',
          target: 'test-value',
          forwardCondition: { label: 'test-value', type: 'unconditional' },
          backwardCondition: { label: 'test-value', type: 'unconditional' },
          reroutes: [{ x: 1, y: 1 }],
        },
      },
      nodes: { key: { label: 'test-value', edgeOrder: ['test-value'], type: 'start' } },
    } as never;
    const wire = agentWorkflowRequestModelRequest.jsonOrThrow(value);
    const roundTripped = agentWorkflowRequestModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
