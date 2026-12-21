import { describe, it, expect } from '@jest/globals';
import {
  workflowUpdateStateNodeModelInput,
  workflowUpdateStateNodeModelInputRequest,
  workflowUpdateStateNodeModelInputResponse,
} from '../../../../src/api/types/WorkflowUpdateStateNodeModelInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowUpdateStateNodeModelInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      updates: [
        {
          type: 'dynamic_variable',
          variableName: 'test-value',
          expression: { value: 'test-value', type: 'string_literal' },
          required: true,
        },
      ],
    } as never;
    const wire = workflowUpdateStateNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowUpdateStateNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit position', () => {
    const value = {
      label: 'test-value',
      edgeOrder: ['test-value'],
      updates: [
        {
          type: 'dynamic_variable',
          variableName: 'test-value',
          expression: { value: 'test-value', type: 'string_literal' },
          required: true,
        },
      ],
    } as never;
    const wire = workflowUpdateStateNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowUpdateStateNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit edgeOrder', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      updates: [
        {
          type: 'dynamic_variable',
          variableName: 'test-value',
          expression: { value: 'test-value', type: 'string_literal' },
          required: true,
        },
      ],
    } as never;
    const wire = workflowUpdateStateNodeModelInputRequest.jsonOrThrow(value);
    const roundTripped = workflowUpdateStateNodeModelInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
