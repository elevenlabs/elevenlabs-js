import { describe, it, expect } from '@jest/globals';
import {
  agentSmbMetadata,
  agentSmbMetadataRequest,
  agentSmbMetadataResponse,
} from '../../../../src/api/types/AgentSmbMetadata';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentSmbMetadata', () => {
  it('round-trips fully populated', () => {
    const value = {
      agentType: 'customer_facing',
      isEphemeral: true,
      sourceFingerprint: 'test-value',
    } as never;
    const wire = agentSmbMetadataRequest.jsonOrThrow(value);
    const roundTripped = agentSmbMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isEphemeral', () => {
    const value = { agentType: 'customer_facing', sourceFingerprint: 'test-value' } as never;
    const wire = agentSmbMetadataRequest.jsonOrThrow(value);
    const roundTripped = agentSmbMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceFingerprint', () => {
    const value = { agentType: 'customer_facing', isEphemeral: true } as never;
    const wire = agentSmbMetadataRequest.jsonOrThrow(value);
    const roundTripped = agentSmbMetadataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
