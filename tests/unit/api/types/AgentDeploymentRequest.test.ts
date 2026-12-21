import { describe, it, expect } from '@jest/globals';
import {
  agentDeploymentRequest,
  agentDeploymentRequestRequest,
  agentDeploymentRequestResponse,
} from '../../../../src/api/types/AgentDeploymentRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentDeploymentRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      requests: [{ branchId: 'test-value', deploymentStrategy: { trafficPercentage: 0 } }],
    } as never;
    const wire = agentDeploymentRequestRequest.jsonOrThrow(value);
    const roundTripped = agentDeploymentRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
