import { describe, it, expect } from '@jest/globals';
import {
  agentAnalysisItemsOutputEvaluationCriteriaItem,
  agentAnalysisItemsOutputEvaluationCriteriaItemRequest,
  agentAnalysisItemsOutputEvaluationCriteriaItemResponse,
} from '../../../../src/api/types/AgentAnalysisItemsOutputEvaluationCriteriaItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentAnalysisItemsOutputEvaluationCriteriaItem', () => {
  it('accepts branch: AttachedUserEvaluationRef', () => {
    const value = {
      source: 'user',
      analysisItemId: 'test-value',
      versionId: 'test-value',
      additionalVersionIds: ['test-value'],
      scope: 'conversation',
      weight: 1,
    } as never;
    expect(() =>
      agentAnalysisItemsOutputEvaluationCriteriaItemResponse.parseOrThrow(
        agentAnalysisItemsOutputEvaluationCriteriaItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: AttachedSystemEvaluationRef', () => {
    const value = {
      source: 'system',
      analysisItemId: '__system_eval_criteria_sentiment',
      scope: 'conversation',
      weight: 1,
    } as never;
    expect(() =>
      agentAnalysisItemsOutputEvaluationCriteriaItemResponse.parseOrThrow(
        agentAnalysisItemsOutputEvaluationCriteriaItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
