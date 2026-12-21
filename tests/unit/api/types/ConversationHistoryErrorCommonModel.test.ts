import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryErrorCommonModel,
  conversationHistoryErrorCommonModelRequest,
  conversationHistoryErrorCommonModelResponse,
} from '../../../../src/api/types/ConversationHistoryErrorCommonModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryErrorCommonModel', () => {
  it('round-trips fully populated', () => {
    const value = { code: 1, reason: 'test-value' } as never;
    const wire = conversationHistoryErrorCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryErrorCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit reason', () => {
    const value = { code: 1 } as never;
    const wire = conversationHistoryErrorCommonModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryErrorCommonModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric code', () => {
    const value = { code: 'not-a-number', reason: 'test-value' } as unknown;
    expect(() => conversationHistoryErrorCommonModelRequest.jsonOrThrow(value)).toThrow();
  });
});
