import { describe, it, expect } from '@jest/globals';
import {
  userEvaluationAnalysisItem,
  userEvaluationAnalysisItemRequest,
  userEvaluationAnalysisItemResponse,
} from '../../../../src/api/types/UserEvaluationAnalysisItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('UserEvaluationAnalysisItem', () => {
  it('round-trips fully populated', () => {
    const value = {
      name: 'test-value',
      source: 'user',
      llm: 'gpt-4o-mini',
      conversationGoalPrompt: 'test-value',
      useKnowledgeBase: true,
      scoring: { mode: 'binary' },
    } as never;
    const wire = userEvaluationAnalysisItemRequest.jsonOrThrow(value);
    const roundTripped = userEvaluationAnalysisItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit source', () => {
    const value = {
      name: 'test-value',
      llm: 'gpt-4o-mini',
      conversationGoalPrompt: 'test-value',
      useKnowledgeBase: true,
      scoring: { mode: 'binary' },
    } as never;
    const wire = userEvaluationAnalysisItemRequest.jsonOrThrow(value);
    const roundTripped = userEvaluationAnalysisItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit llm', () => {
    const value = {
      name: 'test-value',
      source: 'user',
      conversationGoalPrompt: 'test-value',
      useKnowledgeBase: true,
      scoring: { mode: 'binary' },
    } as never;
    const wire = userEvaluationAnalysisItemRequest.jsonOrThrow(value);
    const roundTripped = userEvaluationAnalysisItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit useKnowledgeBase', () => {
    const value = {
      name: 'test-value',
      source: 'user',
      llm: 'gpt-4o-mini',
      conversationGoalPrompt: 'test-value',
      scoring: { mode: 'binary' },
    } as never;
    const wire = userEvaluationAnalysisItemRequest.jsonOrThrow(value);
    const roundTripped = userEvaluationAnalysisItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scoring', () => {
    const value = {
      name: 'test-value',
      source: 'user',
      llm: 'gpt-4o-mini',
      conversationGoalPrompt: 'test-value',
      useKnowledgeBase: true,
    } as never;
    const wire = userEvaluationAnalysisItemRequest.jsonOrThrow(value);
    const roundTripped = userEvaluationAnalysisItemResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = {
      name: 42,
      source: 'user',
      llm: 'gpt-4o-mini',
      conversationGoalPrompt: 'test-value',
      useKnowledgeBase: true,
      scoring: { mode: 'binary' },
    } as unknown;
    expect(() => userEvaluationAnalysisItemRequest.jsonOrThrow(value)).toThrow();
  });
});
