import { describe, it, expect } from '@jest/globals';
import {
  conversationPong,
  conversationPongRequest,
  conversationPongResponse,
} from '../../../../src/api/types/ConversationPong';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationPong', () => {
  it('round-trips fully populated', () => {
    const value = { type: 'pong', eventId: 1 } as never;
    const wire = conversationPongRequest.jsonOrThrow(value);
    const roundTripped = conversationPongResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = { eventId: 1 } as never;
    const wire = conversationPongRequest.jsonOrThrow(value);
    const roundTripped = conversationPongResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric eventId', () => {
    const value = { type: 'pong', eventId: 'not-a-number' } as unknown;
    expect(() => conversationPongRequest.jsonOrThrow(value)).toThrow();
  });
});
