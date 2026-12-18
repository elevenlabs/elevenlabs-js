import { describe, it, expect } from '@jest/globals';
import {
  getTestsPageResponseModel,
  getTestsPageResponseModelRequest,
  getTestsPageResponseModelResponse,
} from '../../../../src/api/types/GetTestsPageResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetTestsPageResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      tests: [
        {
          id: 'test-value',
          name: 'test-value',
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          createdAtUnixSecs: 1,
          lastUpdatedAtUnixSecs: 1,
          type: 'llm',
          entityType: 'test',
          folderParentId: 'test-value',
          folderPath: [{ id: 'test-value', name: 'test-value' }],
          childrenCount: 1,
          conversationInitiationSource: 'unknown',
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = getTestsPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getTestsPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      tests: [
        {
          id: 'test-value',
          name: 'test-value',
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          createdAtUnixSecs: 1,
          lastUpdatedAtUnixSecs: 1,
          type: 'llm',
          entityType: 'test',
          folderParentId: 'test-value',
          folderPath: [{ id: 'test-value', name: 'test-value' }],
          childrenCount: 1,
          conversationInitiationSource: 'unknown',
        },
      ],
      hasMore: true,
    } as never;
    const wire = getTestsPageResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getTestsPageResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
