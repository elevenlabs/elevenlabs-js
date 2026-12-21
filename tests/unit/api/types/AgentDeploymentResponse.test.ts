import { describe, it, expect } from '@jest/globals';
import {
  agentDeploymentResponse,
  agentDeploymentResponseRequest,
  agentDeploymentResponseResponse,
} from '../../../../src/api/types/AgentDeploymentResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentDeploymentResponse', () => {
  it('round-trips fully populated', () => {
    const value = { trafficPercentageBranchIdMap: { key: 1 } } as never;
    const wire = agentDeploymentResponseRequest.jsonOrThrow(value);
    const roundTripped = agentDeploymentResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit trafficPercentageBranchIdMap', () => {
    const value = {} as never;
    const wire = agentDeploymentResponseRequest.jsonOrThrow(value);
    const roundTripped = agentDeploymentResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
