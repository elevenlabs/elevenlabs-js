import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost,
  bodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPostRequest,
  bodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPostResponse,
} from '../../../../../../../../src/api/resources/agents/resources/deployments/types/BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      deploymentRequest: {
        requests: [{ branchId: 'test-value', deploymentStrategy: { trafficPercentage: 0 } }],
      },
    } as never;
    const wire =
      bodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateOrUpdateDeploymentsV1ConvaiAgentsAgentIdDeploymentsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
