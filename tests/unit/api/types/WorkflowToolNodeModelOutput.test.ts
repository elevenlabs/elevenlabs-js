import { describe, it, expect } from '@jest/globals';
import {
  workflowToolNodeModelOutput,
  workflowToolNodeModelOutputRequest,
  workflowToolNodeModelOutputResponse,
} from '../../../../src/api/types/WorkflowToolNodeModelOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowToolNodeModelOutput', () => {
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
    const wire = workflowToolNodeModelOutputRequest.jsonOrThrow(value);
    const roundTripped = workflowToolNodeModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
