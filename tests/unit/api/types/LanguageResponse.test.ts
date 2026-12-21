import { describe, it, expect } from '@jest/globals';
import {
  languageResponse,
  languageResponseRequest,
  languageResponseResponse,
} from '../../../../src/api/types/LanguageResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('LanguageResponse', () => {
  it('round-trips fully populated', () => {
    const value = { languageId: 'test-value', name: 'test-value' } as never;
    const wire = languageResponseRequest.jsonOrThrow(value);
    const roundTripped = languageResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string languageId', () => {
    const value = { languageId: 42, name: 'test-value' } as unknown;
    expect(() => languageResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
