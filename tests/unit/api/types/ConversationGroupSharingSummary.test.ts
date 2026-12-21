import { describe, it, expect } from '@jest/globals';
import {
  conversationGroupSharingSummary,
  conversationGroupSharingSummaryRequest,
  conversationGroupSharingSummaryResponse,
} from '../../../../src/api/types/ConversationGroupSharingSummary';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationGroupSharingSummary', () => {
  it('round-trips fully populated', () => {
    const value = { peopleCount: 1, sharedWithEveryone: true, everyoneRole: 'admin' } as never;
    const wire = conversationGroupSharingSummaryRequest.jsonOrThrow(value);
    const roundTripped = conversationGroupSharingSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sharedWithEveryone', () => {
    const value = { peopleCount: 1, everyoneRole: 'admin' } as never;
    const wire = conversationGroupSharingSummaryRequest.jsonOrThrow(value);
    const roundTripped = conversationGroupSharingSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit everyoneRole', () => {
    const value = { peopleCount: 1, sharedWithEveryone: true } as never;
    const wire = conversationGroupSharingSummaryRequest.jsonOrThrow(value);
    const roundTripped = conversationGroupSharingSummaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric peopleCount', () => {
    const value = {
      peopleCount: 'not-a-number',
      sharedWithEveryone: true,
      everyoneRole: 'admin',
    } as unknown;
    expect(() => conversationGroupSharingSummaryRequest.jsonOrThrow(value)).toThrow();
  });
});
