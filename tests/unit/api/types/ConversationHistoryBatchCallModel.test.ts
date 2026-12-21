import { describe, it, expect } from '@jest/globals';
import {
  conversationHistoryBatchCallModel,
  conversationHistoryBatchCallModelRequest,
  conversationHistoryBatchCallModelResponse,
} from '../../../../src/api/types/ConversationHistoryBatchCallModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ConversationHistoryBatchCallModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      batchCallId: 'test-value',
      batchCallRecipientId: 'test-value',
      campaign: {
        campaignId: 'test-value',
        campaignLeadId: 'test-value',
        coldAttempt: 1,
        conversationType: 'initial',
      },
    } as never;
    const wire = conversationHistoryBatchCallModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryBatchCallModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit campaign', () => {
    const value = { batchCallId: 'test-value', batchCallRecipientId: 'test-value' } as never;
    const wire = conversationHistoryBatchCallModelRequest.jsonOrThrow(value);
    const roundTripped = conversationHistoryBatchCallModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string batchCallId', () => {
    const value = {
      batchCallId: 42,
      batchCallRecipientId: 'test-value',
      campaign: {
        campaignId: 'test-value',
        campaignLeadId: 'test-value',
        coldAttempt: 1,
        conversationType: 'initial',
      },
    } as unknown;
    expect(() => conversationHistoryBatchCallModelRequest.jsonOrThrow(value)).toThrow();
  });
});
