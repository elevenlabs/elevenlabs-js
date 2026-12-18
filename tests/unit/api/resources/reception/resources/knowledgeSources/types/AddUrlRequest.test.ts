import { describe, it, expect } from '@jest/globals';
import {
  addUrlRequest,
  addUrlRequestRequest,
  addUrlRequestResponse,
} from '../../../../../../../../src/api/resources/reception/resources/knowledgeSources/types/AddUrlRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AddUrlRequest', () => {
  it('round-trips fully populated', () => {
    const value = { url: 'test-value', crawlEntireSite: true } as never;
    const wire = addUrlRequestRequest.jsonOrThrow(value);
    const roundTripped = addUrlRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit crawlEntireSite', () => {
    const value = { url: 'test-value' } as never;
    const wire = addUrlRequestRequest.jsonOrThrow(value);
    const roundTripped = addUrlRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string url', () => {
    const value = { url: 42, crawlEntireSite: true } as unknown;
    expect(() => addUrlRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
