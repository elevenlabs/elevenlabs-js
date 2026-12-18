import { describe, it, expect } from '@jest/globals';
import {
  workflowUpdateStateNodeModelOutput,
  workflowUpdateStateNodeModelOutputRequest,
  workflowUpdateStateNodeModelOutputResponse,
} from '../../../../src/api/types/WorkflowUpdateStateNodeModelOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowUpdateStateNodeModelOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      label: 'test-value',
      position: { x: 1, y: 1 },
      edgeOrder: ['test-value'],
      updates: [
        {
          type: 'dynamic_variable',
          variableName: 'test-value',
          expression: { type: 'string_literal', value: 'test-value' },
          required: true,
        },
      ],
    } as never;
    const wire = workflowUpdateStateNodeModelOutputRequest.jsonOrThrow(value);
    const roundTripped = workflowUpdateStateNodeModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
