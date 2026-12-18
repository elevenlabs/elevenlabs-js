import { describe, it, expect } from '@jest/globals';
import {
  getSummariesResponseValue,
  getSummariesResponseValueRequest,
  getSummariesResponseValueResponse,
} from '../../../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/documents/resources/summaries/types/GetSummariesResponseValue';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetSummariesResponseValue', () => {
  it('accepts branch: KnowledgeBaseSummaryBatchSuccessfulResponseModel', () => {
    const value = {
      status: 'success',
      data: {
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
    } as never;
    expect(() =>
      getSummariesResponseValueResponse.parseOrThrow(
        getSummariesResponseValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
  it('accepts branch: BatchFailureResponseModel', () => {
    const value = {
      status: 'failure',
      errorCode: 1,
      errorStatus: 'test-value',
      errorMessage: 'test-value',
    } as never;
    expect(() =>
      getSummariesResponseValueResponse.parseOrThrow(
        getSummariesResponseValueRequest.jsonOrThrow(value),
      ),
    ).not.toThrow();
  });
});
