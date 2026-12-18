import { describe, it, expect } from '@jest/globals';
import {
  evaluationSettingsInput,
  evaluationSettingsInputRequest,
  evaluationSettingsInputResponse,
} from '../../../../src/api/types/EvaluationSettingsInput';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('EvaluationSettingsInput', () => {
  it('round-trips fully populated', () => {
    const value = {
      criteria: [
        {
          id: 'test-value',
          name: 'test-value',
          type: 'prompt',
          conversationGoalPrompt: 'test-value',
          useKnowledgeBase: true,
          scope: 'conversation',
          llm: 'gpt-4o-mini',
          scoringMode: 'binary',
          maxScore: 1,
          scoreInstructions: 'test-value',
        },
      ],
    } as never;
    const wire = evaluationSettingsInputRequest.jsonOrThrow(value);
    const roundTripped = evaluationSettingsInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit criteria', () => {
    const value = {} as never;
    const wire = evaluationSettingsInputRequest.jsonOrThrow(value);
    const roundTripped = evaluationSettingsInputResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
