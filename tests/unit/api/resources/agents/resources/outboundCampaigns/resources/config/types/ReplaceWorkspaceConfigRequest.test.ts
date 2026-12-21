import { describe, it, expect } from '@jest/globals';
import {
  replaceWorkspaceConfigRequest,
  replaceWorkspaceConfigRequestRequest,
  replaceWorkspaceConfigRequestResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/outboundCampaigns/resources/config/types/ReplaceWorkspaceConfigRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReplaceWorkspaceConfigRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      expectedVersion: 1,
      config: {
        policy: { timezone: 'test-value' },
        agentPolicies: { key: { timezone: 'test-value' } },
        whatsappVoicePolicy: { timezone: 'test-value' },
      },
    } as never;
    const wire = replaceWorkspaceConfigRequestRequest.jsonOrThrow(value);
    const roundTripped = replaceWorkspaceConfigRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit expectedVersion', () => {
    const value = {
      config: {
        policy: { timezone: 'test-value' },
        agentPolicies: { key: { timezone: 'test-value' } },
        whatsappVoicePolicy: { timezone: 'test-value' },
      },
    } as never;
    const wire = replaceWorkspaceConfigRequestRequest.jsonOrThrow(value);
    const roundTripped = replaceWorkspaceConfigRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
