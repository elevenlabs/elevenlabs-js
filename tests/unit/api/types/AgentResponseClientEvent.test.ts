import { describe, it, expect } from '@jest/globals';
import {
  agentResponseClientEvent,
  agentResponseClientEventRequest,
  agentResponseClientEventResponse,
} from '../../../../src/api/types/AgentResponseClientEvent';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentResponseClientEvent', () => {
  it('round-trips fully populated', () => {
    const value = {
      agentResponseEvent: {
        agentResponse: 'test-value',
        eventId: 1,
        responseId: 'test-value',
        inResponseToIds: ['test-value'],
        responseType: 'text',
        attachments: [{ url: 'test-value', name: 'test-value', mimeType: 'test-value' }],
      },
    } as never;
    const wire = agentResponseClientEventRequest.jsonOrThrow(value);
    const roundTripped = agentResponseClientEventResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
