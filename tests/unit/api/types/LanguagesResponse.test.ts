import { describe, it, expect } from '@jest/globals';
import {
  languagesResponse,
  languagesResponseRequest,
  languagesResponseResponse,
} from '../../../../src/api/types/LanguagesResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('LanguagesResponse', () => {
  it('accepts branch: PairedLanguagesResponse', () => {
    const value = {
      languagePairs: [
        {
          sourceLanguage: { code: 'test-value', label: 'test-value' },
          destinationLanguages: [{ code: 'test-value', label: 'test-value' }],
        },
      ],
      kind: 'pair',
    } as never;
    expect(() =>
      languagesResponseResponse.parseOrThrow(languagesResponseRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: SingleLanguagesResponse', () => {
    const value = {
      languages: [{ code: 'test-value', label: 'test-value' }],
      kind: 'single',
    } as never;
    expect(() =>
      languagesResponseResponse.parseOrThrow(languagesResponseRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
