import { describe, it, expect } from '@jest/globals';
import {
  getKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem,
  getKnowledgeBaseSummaryFolderResponseModelDependentAgentsItemRequest,
  getKnowledgeBaseSummaryFolderResponseModelDependentAgentsItemResponse,
} from '../../../../src/api/types/GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetKnowledgeBaseSummaryFolderResponseModelDependentAgentsItem', () => {
  it('accepts branch: DependentAvailableAgentIdentifier', () => {
    const value = {
      referencedResourceIds: ['test-value'],
      id: 'test-value',
      name: 'test-value',
      createdAtUnixSecs: 1,
      accessLevel: 'admin',
      type: 'available',
    } as never;
    expect(() =>
      getKnowledgeBaseSummaryFolderResponseModelDependentAgentsItemResponse.parseOrThrow(
        getKnowledgeBaseSummaryFolderResponseModelDependentAgentsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: DependentUnknownAgentIdentifier', () => {
    const value = {
      referencedResourceIds: ['test-value'],
      id: 'test-value',
      type: 'unknown',
    } as never;
    expect(() =>
      getKnowledgeBaseSummaryFolderResponseModelDependentAgentsItemResponse.parseOrThrow(
        getKnowledgeBaseSummaryFolderResponseModelDependentAgentsItemRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
