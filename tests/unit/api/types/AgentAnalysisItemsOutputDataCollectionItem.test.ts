import { describe, it, expect } from '@jest/globals';
import {
  agentAnalysisItemsOutputDataCollectionItem,
  agentAnalysisItemsOutputDataCollectionItemRequest,
  agentAnalysisItemsOutputDataCollectionItemResponse,
} from '../../../../src/api/types/AgentAnalysisItemsOutputDataCollectionItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AgentAnalysisItemsOutputDataCollectionItem', () => {
  it('accepts branch: AttachedUserDataCollectionRef', () => {
    const value = {
      source: 'user',
      analysisItemId: 'test-value',
      versionId: 'test-value',
      scope: 'conversation',
    } as never;
    expect(() =>
      agentAnalysisItemsOutputDataCollectionItemResponse.parseOrThrow(
        agentAnalysisItemsOutputDataCollectionItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: AttachedSystemDataCollectionRef', () => {
    const value = {
      source: 'system',
      analysisItemId: '__system_data_collection_topic',
      scope: 'conversation',
    } as never;
    expect(() =>
      agentAnalysisItemsOutputDataCollectionItemResponse.parseOrThrow(
        agentAnalysisItemsOutputDataCollectionItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
