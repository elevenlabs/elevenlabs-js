import { describe, it, expect } from '@jest/globals';
import {
  bodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch,
  pronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchRequest,
  pronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchResponse,
} from '../../../../../../src/api/resources/pronunciationDictionaries/types/BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUpdatePronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatch', () => {
  it('round-trips fully populated', () => {
    const value = { archived: true, name: 'test-value' } as never;
    const wire =
      pronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      pronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit archived', () => {
    const value = { name: 'test-value' } as never;
    const wire =
      pronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      pronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit name', () => {
    const value = { archived: true } as never;
    const wire =
      pronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      pronunciationDictionaryV1PronunciationDictionariesPronunciationDictionaryIdPatchResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
