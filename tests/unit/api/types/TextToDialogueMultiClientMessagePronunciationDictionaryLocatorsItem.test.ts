import { describe, it, expect } from '@jest/globals';
import {
  textToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem,
  textToDialogueMultiClientMessagePronunciationDictionaryLocatorsItemRequest,
  textToDialogueMultiClientMessagePronunciationDictionaryLocatorsItemResponse,
} from '../../../../src/api/types/TextToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('TextToDialogueMultiClientMessagePronunciationDictionaryLocatorsItem', () => {
  it('round-trips fully populated', () => {
    const value = { pronunciationDictionaryId: 'test-value', versionId: 'test-value' } as never;
    const wire =
      textToDialogueMultiClientMessagePronunciationDictionaryLocatorsItemRequest.jsonOrThrow(value);
    const roundTripped =
      textToDialogueMultiClientMessagePronunciationDictionaryLocatorsItemResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string pronunciationDictionaryId', () => {
    const value = { pronunciationDictionaryId: 42, versionId: 'test-value' } as unknown;
    expect(() =>
      textToDialogueMultiClientMessagePronunciationDictionaryLocatorsItemRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
