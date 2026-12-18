import { describe, it, expect } from '@jest/globals';
import {
  analysisItemVersionsResponseModel,
  analysisItemVersionsResponseModelRequest,
  analysisItemVersionsResponseModelResponse,
} from '../../../../src/api/types/AnalysisItemVersionsResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AnalysisItemVersionsResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      versions: [
        {
          id: 'test-value',
          versionNumber: 1,
          createdAtUnixSecs: 1,
          definition: {
            name: 'test-value',
            conversationGoalPrompt: 'test-value',
            useKnowledgeBase: true,
            kind: 'evaluation',
          },
        },
      ],
      currentVersionId: 'test-value',
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = analysisItemVersionsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = analysisItemVersionsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      versions: [
        {
          id: 'test-value',
          versionNumber: 1,
          createdAtUnixSecs: 1,
          definition: {
            name: 'test-value',
            conversationGoalPrompt: 'test-value',
            useKnowledgeBase: true,
            kind: 'evaluation',
          },
        },
      ],
      currentVersionId: 'test-value',
      hasMore: true,
    } as never;
    const wire = analysisItemVersionsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = analysisItemVersionsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string currentVersionId', () => {
    const value = {
      versions: [
        {
          id: 'test-value',
          versionNumber: 1,
          createdAtUnixSecs: 1,
          definition: {
            name: 'test-value',
            conversationGoalPrompt: 'test-value',
            useKnowledgeBase: true,
            kind: 'evaluation',
          },
        },
      ],
      currentVersionId: 42,
      nextCursor: 'test-value',
      hasMore: true,
    } as unknown;
    expect(() => analysisItemVersionsResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
