import { describe, it, expect } from '@jest/globals';
import {
  bodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost,
  pronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPostRequest,
  pronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPostResponse,
} from '../../../../../../../../../../src/api/resources/studio/resources/projects/resources/pronunciationDictionaries/types/BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreatePronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
      invalidateAffectedText: true,
    } as never;
    const wire =
      pronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      pronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit invalidateAffectedText', () => {
    const value = {
      pronunciationDictionaryLocators: [
        { pronunciationDictionaryId: 'test-value', versionId: 'test-value' },
      ],
    } as never;
    const wire =
      pronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      pronunciationDictionariesV1StudioProjectsProjectIdPronunciationDictionariesPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
