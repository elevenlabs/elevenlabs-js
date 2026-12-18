import { describe, it, expect } from '@jest/globals';
import {
  pronunciationDictionary,
  pronunciationDictionaryRequest,
  pronunciationDictionaryResponse,
} from '../../../../../../../../src/api/resources/pronunciationDictionaries/resources/rules/types/PronunciationDictionary';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('PronunciationDictionary', () => {
  it('round-trips fully populated', () => {
    const value = {
      rules: [
        {
          stringToReplace: 'test-value',
          caseSensitive: true,
          wordBoundaries: true,
          alias: 'test-value',
          type: 'alias',
        },
      ],
    } as never;
    const wire = pronunciationDictionaryRequest.jsonOrThrow(value);
    const roundTripped = pronunciationDictionaryResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
