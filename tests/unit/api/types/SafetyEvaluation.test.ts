import { describe, it, expect } from '@jest/globals';
import {
  safetyEvaluation,
  safetyEvaluationRequest,
  safetyEvaluationResponse,
} from '../../../../src/api/types/SafetyEvaluation';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SafetyEvaluation', () => {
  it('round-trips fully populated', () => {
    const value = {
      isUnsafe: true,
      llmReason: 'test-value',
      safetyPromptVersion: 1,
      matchedRuleId: ['sexual_minors'],
    } as never;
    const wire = safetyEvaluationRequest.jsonOrThrow(value);
    const roundTripped = safetyEvaluationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isUnsafe', () => {
    const value = {
      llmReason: 'test-value',
      safetyPromptVersion: 1,
      matchedRuleId: ['sexual_minors'],
    } as never;
    const wire = safetyEvaluationRequest.jsonOrThrow(value);
    const roundTripped = safetyEvaluationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit llmReason', () => {
    const value = {
      isUnsafe: true,
      safetyPromptVersion: 1,
      matchedRuleId: ['sexual_minors'],
    } as never;
    const wire = safetyEvaluationRequest.jsonOrThrow(value);
    const roundTripped = safetyEvaluationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit safetyPromptVersion', () => {
    const value = {
      isUnsafe: true,
      llmReason: 'test-value',
      matchedRuleId: ['sexual_minors'],
    } as never;
    const wire = safetyEvaluationRequest.jsonOrThrow(value);
    const roundTripped = safetyEvaluationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit matchedRuleId', () => {
    const value = { isUnsafe: true, llmReason: 'test-value', safetyPromptVersion: 1 } as never;
    const wire = safetyEvaluationRequest.jsonOrThrow(value);
    const roundTripped = safetyEvaluationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
