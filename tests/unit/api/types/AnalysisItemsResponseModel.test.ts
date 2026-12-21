import { describe, it, expect } from '@jest/globals';
import {
  analysisItemsResponseModel,
  analysisItemsResponseModelRequest,
  analysisItemsResponseModelResponse,
} from '../../../../src/api/types/AnalysisItemsResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AnalysisItemsResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      analysisItems: [
        {
          id: 'test-value',
          definition: {
            name: 'test-value',
            conversationGoalPrompt: 'test-value',
            useKnowledgeBase: true,
            kind: 'evaluation',
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          createdAtUnixSecs: 1,
          updatedAtUnixSecs: 1,
          currentVersionId: 'test-value',
          legacySourceId: 'test-value',
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = analysisItemsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = analysisItemsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      analysisItems: [
        {
          id: 'test-value',
          definition: {
            name: 'test-value',
            conversationGoalPrompt: 'test-value',
            useKnowledgeBase: true,
            kind: 'evaluation',
          },
          accessInfo: {
            isCreator: true,
            creatorName: 'test-value',
            creatorEmail: 'test-value',
            role: 'admin',
          },
          createdAtUnixSecs: 1,
          updatedAtUnixSecs: 1,
          currentVersionId: 'test-value',
          legacySourceId: 'test-value',
        },
      ],
      hasMore: true,
    } as never;
    const wire = analysisItemsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = analysisItemsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
