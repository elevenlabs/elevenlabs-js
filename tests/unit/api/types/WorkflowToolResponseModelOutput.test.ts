import { describe, it, expect } from '@jest/globals';
import {
  workflowToolResponseModelOutput,
  workflowToolResponseModelOutputRequest,
  workflowToolResponseModelOutputResponse,
} from '../../../../src/api/types/WorkflowToolResponseModelOutput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowToolResponseModelOutput', () => {
  it('round-trips fully populated', () => {
    const value = {
      steps: [
        { stepLatencySecs: 1, edgeId: 'test-value', targetNodeId: 'test-value', type: 'edge' },
      ],
    } as never;
    const wire = workflowToolResponseModelOutputRequest.jsonOrThrow(value);
    const roundTripped = workflowToolResponseModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit steps', () => {
    const value = {} as never;
    const wire = workflowToolResponseModelOutputRequest.jsonOrThrow(value);
    const roundTripped = workflowToolResponseModelOutputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
