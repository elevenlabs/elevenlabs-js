import { describe, it, expect } from '@jest/globals';
import {
  conversationProgress,
  conversationProgressRequest,
  conversationProgressResponse,
} from '../../../../src/api/types/ConversationProgress';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationProgress', () => {
  it('round-trips fully populated', () => {
    const value = {
      scheduled: 1,
      scheduledByType: { key: 1 },
      awaitingPermission: 1,
      inProgress: 1,
      awaitingAnalysis: 1,
    } as never;
    const wire = conversationProgressRequest.jsonOrThrow(value);
    const roundTripped = conversationProgressResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric scheduled', () => {
    const value = {
      scheduled: 'not-a-number',
      scheduledByType: { key: 1 },
      awaitingPermission: 1,
      inProgress: 1,
      awaitingAnalysis: 1,
    } as unknown;
    expect(() => conversationProgressRequest.jsonOrThrow(value)).toThrow();
  });
});
