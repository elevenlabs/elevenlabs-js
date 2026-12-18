import { describe, it, expect } from '@jest/globals';
import {
  languagePresetTranslation,
  languagePresetTranslationRequest,
  languagePresetTranslationResponse,
} from '../../../../src/api/types/LanguagePresetTranslation';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('LanguagePresetTranslation', () => {
  it('round-trips fully populated', () => {
    const value = { sourceHash: 'test-value', text: 'test-value' } as never;
    const wire = languagePresetTranslationRequest.jsonOrThrow(value);
    const roundTripped = languagePresetTranslationResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string sourceHash', () => {
    const value = { sourceHash: 42, text: 'test-value' } as unknown;
    expect(() => languagePresetTranslationRequest.jsonOrThrow(value)).toThrow();
  });
});
