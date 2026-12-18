import { describe, it, expect } from '@jest/globals';
import {
  agentSpeakerAgentSpeakerEvent,
  agentSpeakerAgentSpeakerEventRequest,
  agentSpeakerAgentSpeakerEventResponse,
} from '../../../../src/api/types/AgentSpeakerAgentSpeakerEvent';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentSpeakerAgentSpeakerEvent', () => {
  it('round-trips fully populated', () => {
    const value = { voiceId: 'test-value', eventId: 1 } as never;
    const wire = agentSpeakerAgentSpeakerEventRequest.jsonOrThrow(value);
    const roundTripped = agentSpeakerAgentSpeakerEventResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string voiceId', () => {
    const value = { voiceId: 42, eventId: 1 } as unknown;
    expect(() => agentSpeakerAgentSpeakerEventRequest.jsonOrThrow(value)).toThrow();
  });
});
