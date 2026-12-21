import { describe, it, expect } from '@jest/globals';
import {
  workflowEdgeModelInput,
  workflowEdgeModelInputRequest,
  workflowEdgeModelInputResponse,
} from '../../../../src/api/types/WorkflowEdgeModelInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowEdgeModelInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      source: 'test-value',
      target: 'test-value',
      forwardCondition: { label: 'test-value', type: 'unconditional' },
      backwardCondition: { label: 'test-value', type: 'unconditional' },
      reroutes: [{ x: 1, y: 1 }],
    } as never;
    const wire = workflowEdgeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowEdgeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit forwardCondition', () => {
    const value = {
      source: 'test-value',
      target: 'test-value',
      backwardCondition: { label: 'test-value', type: 'unconditional' },
      reroutes: [{ x: 1, y: 1 }],
    } as never;
    const wire = workflowEdgeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowEdgeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit backwardCondition', () => {
    const value = {
      source: 'test-value',
      target: 'test-value',
      forwardCondition: { label: 'test-value', type: 'unconditional' },
      reroutes: [{ x: 1, y: 1 }],
    } as never;
    const wire = workflowEdgeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowEdgeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reroutes', () => {
    const value = {
      source: 'test-value',
      target: 'test-value',
      forwardCondition: { label: 'test-value', type: 'unconditional' },
      backwardCondition: { label: 'test-value', type: 'unconditional' },
    } as never;
    const wire = workflowEdgeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowEdgeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string source', () => {
    const value = {
      source: 42,
      target: 'test-value',
      forwardCondition: { label: 'test-value', type: 'unconditional' },
      backwardCondition: { label: 'test-value', type: 'unconditional' },
      reroutes: [{ x: 1, y: 1 }],
    } as unknown;
    expect(() => workflowEdgeModelInputRequest.jsonOrThrow(value)).toThrow();
  });
});
