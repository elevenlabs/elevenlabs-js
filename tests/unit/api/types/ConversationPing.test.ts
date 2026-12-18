import { describe, it, expect } from '@jest/globals';
import {
  conversationPing,
  conversationPingRequest,
  conversationPingResponse,
} from '../../../../src/api/types/ConversationPing';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationPing', () => {
  it('round-trips fully populated', () => {
    const value = { pingEvent: { eventId: 1, pingMs: 1 }, type: 'ping' } as never;
    const wire = conversationPingRequest.jsonOrThrow(value);
    const roundTripped = conversationPingResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = { pingEvent: { eventId: 1, pingMs: 1 } } as never;
    const wire = conversationPingRequest.jsonOrThrow(value);
    const roundTripped = conversationPingResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
