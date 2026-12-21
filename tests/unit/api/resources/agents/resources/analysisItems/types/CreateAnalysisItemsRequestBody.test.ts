import { describe, it, expect } from '@jest/globals';
import {
  createAnalysisItemsRequestBody,
  createAnalysisItemsRequestBodyRequest,
  createAnalysisItemsRequestBodyResponse,
} from '../../../../../../../../src/api/resources/agents/resources/analysisItems/types/CreateAnalysisItemsRequestBody';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('CreateAnalysisItemsRequestBody', () => {
  it('accepts branch: UserEvaluationAnalysisItem', () => {
    const value = {
      name: 'test-value',
      source: 'user',
      llm: 'gpt-4o-mini',
      conversationGoalPrompt: 'test-value',
      useKnowledgeBase: true,
      scoring: { mode: 'binary' },
      kind: 'evaluation',
    } as never;
    expect(() =>
      createAnalysisItemsRequestBodyResponse.parseOrThrow(
        createAnalysisItemsRequestBodyRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: UserDataCollectionAnalysisItemInput', () => {
    const value = {
      name: 'test-value',
      source: 'user',
      llm: 'gpt-4o-mini',
      valueSchema: {
        type: 'boolean',
        description: 'test-value',
        enum: ['test-value'],
        isSystemProvided: true,
        dynamicVariable: 'test-value',
        allowedValuesDynamicVariable: 'test-value',
        isOmitted: true,
      },
      kind: 'data_collection',
    } as never;
    expect(() =>
      createAnalysisItemsRequestBodyResponse.parseOrThrow(
        createAnalysisItemsRequestBodyRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
