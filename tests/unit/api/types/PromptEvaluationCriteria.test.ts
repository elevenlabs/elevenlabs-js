import { describe, it, expect } from '@jest/globals';
import {
  promptEvaluationCriteria,
  promptEvaluationCriteriaRequest,
  promptEvaluationCriteriaResponse,
} from '../../../../src/api/types/PromptEvaluationCriteria';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PromptEvaluationCriteria', () => {
  it('round-trips fully populated', () => {
    const value = {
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
    } as never;
    const wire = promptEvaluationCriteriaRequest.jsonOrThrow(value);
    const roundTripped = promptEvaluationCriteriaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      conversationGoalPrompt: 'test-value',
      useKnowledgeBase: true,
      scope: 'conversation',
      llm: 'gpt-4o-mini',
      scoringMode: 'binary',
      maxScore: 1,
      scoreInstructions: 'test-value',
    } as never;
    const wire = promptEvaluationCriteriaRequest.jsonOrThrow(value);
    const roundTripped = promptEvaluationCriteriaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit useKnowledgeBase', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      type: 'prompt',
      conversationGoalPrompt: 'test-value',
      scope: 'conversation',
      llm: 'gpt-4o-mini',
      scoringMode: 'binary',
      maxScore: 1,
      scoreInstructions: 'test-value',
    } as never;
    const wire = promptEvaluationCriteriaRequest.jsonOrThrow(value);
    const roundTripped = promptEvaluationCriteriaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scope', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      type: 'prompt',
      conversationGoalPrompt: 'test-value',
      useKnowledgeBase: true,
      llm: 'gpt-4o-mini',
      scoringMode: 'binary',
      maxScore: 1,
      scoreInstructions: 'test-value',
    } as never;
    const wire = promptEvaluationCriteriaRequest.jsonOrThrow(value);
    const roundTripped = promptEvaluationCriteriaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit llm', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      type: 'prompt',
      conversationGoalPrompt: 'test-value',
      useKnowledgeBase: true,
      scope: 'conversation',
      scoringMode: 'binary',
      maxScore: 1,
      scoreInstructions: 'test-value',
    } as never;
    const wire = promptEvaluationCriteriaRequest.jsonOrThrow(value);
    const roundTripped = promptEvaluationCriteriaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scoringMode', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      type: 'prompt',
      conversationGoalPrompt: 'test-value',
      useKnowledgeBase: true,
      scope: 'conversation',
      llm: 'gpt-4o-mini',
      maxScore: 1,
      scoreInstructions: 'test-value',
    } as never;
    const wire = promptEvaluationCriteriaRequest.jsonOrThrow(value);
    const roundTripped = promptEvaluationCriteriaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxScore', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      type: 'prompt',
      conversationGoalPrompt: 'test-value',
      useKnowledgeBase: true,
      scope: 'conversation',
      llm: 'gpt-4o-mini',
      scoringMode: 'binary',
      scoreInstructions: 'test-value',
    } as never;
    const wire = promptEvaluationCriteriaRequest.jsonOrThrow(value);
    const roundTripped = promptEvaluationCriteriaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scoreInstructions', () => {
    const value = {
      id: 'test-value',
      name: 'test-value',
      type: 'prompt',
      conversationGoalPrompt: 'test-value',
      useKnowledgeBase: true,
      scope: 'conversation',
      llm: 'gpt-4o-mini',
      scoringMode: 'binary',
      maxScore: 1,
    } as never;
    const wire = promptEvaluationCriteriaRequest.jsonOrThrow(value);
    const roundTripped = promptEvaluationCriteriaResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      name: 'test-value',
      type: 'prompt',
      conversationGoalPrompt: 'test-value',
      useKnowledgeBase: true,
      scope: 'conversation',
      llm: 'gpt-4o-mini',
      scoringMode: 'binary',
      maxScore: 1,
      scoreInstructions: 'test-value',
    } as unknown;
    expect(() => promptEvaluationCriteriaRequest.jsonOrThrow(value)).toThrow();
  });
});
