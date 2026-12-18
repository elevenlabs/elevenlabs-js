import { describe, it, expect } from '@jest/globals';
import {
  answerKnowledgeGapParams,
  answerKnowledgeGapParamsRequest,
  answerKnowledgeGapParamsResponse,
} from '../../../../src/api/types/AnswerKnowledgeGapParams';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AnswerKnowledgeGapParams', () => {
  it('round-trips fully populated', () => {
    const value = { smbToolType: 'answer_knowledge_gap' } as never;
    const wire = answerKnowledgeGapParamsRequest.jsonOrThrow(value);
    const roundTripped = answerKnowledgeGapParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit smbToolType', () => {
    const value = {} as never;
    const wire = answerKnowledgeGapParamsRequest.jsonOrThrow(value);
    const roundTripped = answerKnowledgeGapParamsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
