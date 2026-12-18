import { describe, it, expect } from '@jest/globals';
import {
  agentResponseMetadataAgentResponseMetadataEvent,
  agentResponseMetadataAgentResponseMetadataEventRequest,
  agentResponseMetadataAgentResponseMetadataEventResponse,
} from '../../../../src/api/types/AgentResponseMetadataAgentResponseMetadataEvent';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentResponseMetadataAgentResponseMetadataEvent', () => {
  it('round-trips fully populated', () => {
    const value = { metadata: { key: {} }, eventId: 1 } as never;
    const wire = agentResponseMetadataAgentResponseMetadataEventRequest.jsonOrThrow(value);
    const roundTripped = agentResponseMetadataAgentResponseMetadataEventResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric eventId', () => {
    const value = { metadata: { key: {} }, eventId: 'not-a-number' } as unknown;
    expect(() =>
      agentResponseMetadataAgentResponseMetadataEventRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
