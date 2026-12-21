import { describe, it, expect } from '@jest/globals';
import {
  workflowToolNodeModelInput,
  workflowToolNodeModelInputRequest,
  workflowToolNodeModelInputResponse,
} from '../../../../src/api/types/WorkflowToolNodeModelInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowToolNodeModelInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      tools: [
        {
          toolId: 'test-value',
          schemaOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
        },
      ],
    } as never;
    const wire = workflowToolNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowToolNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit label', () => {
    const value = {
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      tools: [
        {
          toolId: 'test-value',
          schemaOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
        },
      ],
    } as never;
    const wire = workflowToolNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowToolNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit position', () => {
    const value = {
      label: 'test-value',
      edgeOrder: ['test-value'],
      tools: [
        {
          toolId: 'test-value',
          schemaOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
        },
      ],
    } as never;
    const wire = workflowToolNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowToolNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit edgeOrder', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      tools: [
        {
          toolId: 'test-value',
          schemaOverrides: { key: { constantValue: 'test-value', source: 'constant' } },
        },
      ],
    } as never;
    const wire = workflowToolNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowToolNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit tools', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
    } as never;
    const wire = workflowToolNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowToolNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
