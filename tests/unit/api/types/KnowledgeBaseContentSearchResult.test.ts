import { describe, it, expect } from '@jest/globals';
import {
  knowledgeBaseContentSearchResult,
  knowledgeBaseContentSearchResultRequest,
  knowledgeBaseContentSearchResultResponse,
} from '../../../../src/api/types/KnowledgeBaseContentSearchResult';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('KnowledgeBaseContentSearchResult', () => {
  it('round-trips fully populated', () => {
    const value = {
      document: {
        id: 'test-value',
        name: 'test-value',
        metadata: { createdAtUnixSecs: 1, lastUpdatedAtUnixSecs: 1, sizeBytes: 1 },
        supportedUsages: ['prompt'],
        accessInfo: {
          isCreator: true,
          creatorName: 'test-value',
          creatorEmail: 'test-value',
          role: 'admin',
        },
        folderParentId: 'test-value',
        dependentAgents: [
          {
            referencedResourceIds: ['test-value'],
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        type: 'url',
        url: 'test-value',
      },
      searchSnippet: [{ value: 'test-value', isHit: true }],
      score: 1,
    } as never;
    const wire = knowledgeBaseContentSearchResultRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseContentSearchResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit searchSnippet', () => {
    const value = {
      document: {
        id: 'test-value',
        name: 'test-value',
        metadata: { createdAtUnixSecs: 1, lastUpdatedAtUnixSecs: 1, sizeBytes: 1 },
        supportedUsages: ['prompt'],
        accessInfo: {
          isCreator: true,
          creatorName: 'test-value',
          creatorEmail: 'test-value',
          role: 'admin',
        },
        folderParentId: 'test-value',
        dependentAgents: [
          {
            referencedResourceIds: ['test-value'],
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        type: 'url',
        url: 'test-value',
      },
      score: 1,
    } as never;
    const wire = knowledgeBaseContentSearchResultRequest.jsonOrThrow(value);
    const roundTripped = knowledgeBaseContentSearchResultResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric score', () => {
    const value = {
      document: {
        id: 'test-value',
        name: 'test-value',
        metadata: { createdAtUnixSecs: 1, lastUpdatedAtUnixSecs: 1, sizeBytes: 1 },
        supportedUsages: ['prompt'],
        accessInfo: {
          isCreator: true,
          creatorName: 'test-value',
          creatorEmail: 'test-value',
          role: 'admin',
        },
        folderParentId: 'test-value',
        dependentAgents: [
          {
            referencedResourceIds: ['test-value'],
            id: 'test-value',
            name: 'test-value',
            createdAtUnixSecs: 1,
            accessLevel: 'admin',
            type: 'available',
          },
        ],
        type: 'url',
        url: 'test-value',
      },
      searchSnippet: [{ value: 'test-value', isHit: true }],
      score: 'not-a-number',
    } as unknown;
    expect(() => knowledgeBaseContentSearchResultRequest.jsonOrThrow(value)).toThrow();
  });
});
