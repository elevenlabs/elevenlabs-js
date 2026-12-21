import { describe, it, expect } from '@jest/globals';
import {
  receptionConversationKnowledgeGap,
  receptionConversationKnowledgeGapRequest,
  receptionConversationKnowledgeGapResponse,
} from '../../../../src/api/types/ReceptionConversationKnowledgeGap';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionConversationKnowledgeGap', () => {
  it('round-trips fully populated', () => {
    const value = {
      knowledgeGapId: 'test-value',
      question: 'test-value',
      answer: 'test-value',
      status: 'open',
      createdAtUnix: 1,
    } as never;
    const wire = receptionConversationKnowledgeGapRequest.jsonOrThrow(value);
    const roundTripped = receptionConversationKnowledgeGapResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string knowledgeGapId', () => {
    const value = {
      knowledgeGapId: 42,
      question: 'test-value',
      answer: 'test-value',
      status: 'open',
      createdAtUnix: 1,
    } as unknown;
    expect(() => receptionConversationKnowledgeGapRequest.jsonOrThrow(value)).toThrow();
  });
});
