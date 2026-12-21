import { describe, it, expect } from '@jest/globals';
import {
  getKnowledgeBaseListResponseModel,
  getKnowledgeBaseListResponseModelRequest,
  getKnowledgeBaseListResponseModelResponse,
} from '../../../../src/api/types/GetKnowledgeBaseListResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetKnowledgeBaseListResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      documents: [
        {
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
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = getKnowledgeBaseListResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseListResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      documents: [
        {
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
      ],
      hasMore: true,
    } as never;
    const wire = getKnowledgeBaseListResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getKnowledgeBaseListResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
