import { describe, it, expect } from '@jest/globals';
import {
  analysisItemVersionResponseModel,
  analysisItemVersionResponseModelRequest,
  analysisItemVersionResponseModelResponse,
} from '../../../../src/api/types/AnalysisItemVersionResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AnalysisItemVersionResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      versionNumber: 1,
      createdAtUnixSecs: 1,
      definition: {
        name: 'test-value',
        conversationGoalPrompt: 'test-value',
        useKnowledgeBase: true,
        kind: 'evaluation',
      },
    } as never;
    const wire = analysisItemVersionResponseModelRequest.jsonOrThrow(value);
    const roundTripped = analysisItemVersionResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      versionNumber: 1,
      createdAtUnixSecs: 1,
      definition: {
        name: 'test-value',
        conversationGoalPrompt: 'test-value',
        useKnowledgeBase: true,
        kind: 'evaluation',
      },
    } as unknown;
    expect(() => analysisItemVersionResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
