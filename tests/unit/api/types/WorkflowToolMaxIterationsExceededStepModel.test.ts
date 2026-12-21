import { describe, it, expect } from '@jest/globals';
import {
  workflowToolMaxIterationsExceededStepModel,
  workflowToolMaxIterationsExceededStepModelRequest,
  workflowToolMaxIterationsExceededStepModelResponse,
} from '../../../../src/api/types/WorkflowToolMaxIterationsExceededStepModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('WorkflowToolMaxIterationsExceededStepModel', () => {
  it('round-trips fully populated', () => {
    const value = { stepLatencySecs: 1, maxIterations: 1 } as never;
    const wire = workflowToolMaxIterationsExceededStepModelRequest.jsonOrThrow(value);
    const roundTripped = workflowToolMaxIterationsExceededStepModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric stepLatencySecs', () => {
    const value = { stepLatencySecs: 'not-a-number', maxIterations: 1 } as unknown;
    expect(() => workflowToolMaxIterationsExceededStepModelRequest.jsonOrThrow(value)).toThrow();
  });
});
