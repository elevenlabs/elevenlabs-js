import { describe, it, expect } from '@jest/globals';
import {
  agentChatResponsePart,
  agentChatResponsePartRequest,
  agentChatResponsePartResponse,
} from '../../../../src/api/types/AgentChatResponsePart';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentChatResponsePart', () => {
  it('round-trips fully populated', () => {
    const value = {
      textResponsePart: { text: 'test-value', type: 'start', eventId: 1, responseId: 'test-value' },
      type: 'agent_chat_response_part',
    } as never;
    const wire = agentChatResponsePartRequest.jsonOrThrow(value);
    const roundTripped = agentChatResponsePartResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      textResponsePart: { text: 'test-value', type: 'start', eventId: 1, responseId: 'test-value' },
    } as never;
    const wire = agentChatResponsePartRequest.jsonOrThrow(value);
    const roundTripped = agentChatResponsePartResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
