import { describe, it, expect } from '@jest/globals';
import {
  unitTestToolCallParameterEval,
  unitTestToolCallParameterEvalRequest,
  unitTestToolCallParameterEvalResponse,
} from '../../../../src/api/types/UnitTestToolCallParameterEval';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UnitTestToolCallParameterEval', () => {
  it('accepts branch: LlmParameterEvaluationStrategy', () => {
    const value = { type: 'llm', description: 'test-value' } as never;
    expect(() =>
      unitTestToolCallParameterEvalResponse.parseOrThrow(
        unitTestToolCallParameterEvalRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: RegexParameterEvaluationStrategy', () => {
    const value = { type: 'regex', pattern: 'test-value' } as never;
    expect(() =>
      unitTestToolCallParameterEvalResponse.parseOrThrow(
        unitTestToolCallParameterEvalRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: ExactParameterEvaluationStrategy', () => {
    const value = { type: 'exact', expectedValue: 'test-value' } as never;
    expect(() =>
      unitTestToolCallParameterEvalResponse.parseOrThrow(
        unitTestToolCallParameterEvalRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: MatchAnythingParameterEvaluationStrategy', () => {
    const value = { type: 'anything' } as never;
    expect(() =>
      unitTestToolCallParameterEvalResponse.parseOrThrow(
        unitTestToolCallParameterEvalRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
