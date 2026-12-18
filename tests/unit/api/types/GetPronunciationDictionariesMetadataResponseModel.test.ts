import { describe, it, expect } from '@jest/globals';
import {
  getPronunciationDictionariesMetadataResponseModel,
  getPronunciationDictionariesMetadataResponseModelRequest,
  getPronunciationDictionariesMetadataResponseModelResponse,
} from '../../../../src/api/types/GetPronunciationDictionariesMetadataResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetPronunciationDictionariesMetadataResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      pronunciationDictionaries: [
        {
          id: 'test-value',
          latestVersionId: 'test-value',
          latestVersionRulesNum: 1,
          name: 'test-value',
          permissionOnResource: 'admin',
          createdBy: 'test-value',
          creationTimeUnix: 1,
          archivedTimeUnix: 1,
          description: 'test-value',
        },
      ],
      nextCursor: 'test-value',
      hasMore: true,
    } as never;
    const wire = getPronunciationDictionariesMetadataResponseModelRequest.jsonOrThrow(value);
    const roundTripped =
      getPronunciationDictionariesMetadataResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      pronunciationDictionaries: [
        {
          id: 'test-value',
          latestVersionId: 'test-value',
          latestVersionRulesNum: 1,
          name: 'test-value',
          permissionOnResource: 'admin',
          createdBy: 'test-value',
          creationTimeUnix: 1,
          archivedTimeUnix: 1,
          description: 'test-value',
        },
      ],
      hasMore: true,
    } as never;
    const wire = getPronunciationDictionariesMetadataResponseModelRequest.jsonOrThrow(value);
    const roundTripped =
      getPronunciationDictionariesMetadataResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
