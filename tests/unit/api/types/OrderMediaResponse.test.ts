import { describe, it, expect } from '@jest/globals';
import {
  orderMediaResponse,
  orderMediaResponseRequest,
  orderMediaResponseResponse,
} from '../../../../src/api/types/OrderMediaResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('OrderMediaResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      mediaId: 'test-value',
      name: 'test-value',
      contentType: 'test-value',
      language: 'test-value',
      signedUrl: 'test-value',
    } as never;
    const wire = orderMediaResponseRequest.jsonOrThrow(value);
    const roundTripped = orderMediaResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit language', () => {
    const value = {
      mediaId: 'test-value',
      name: 'test-value',
      contentType: 'test-value',
      signedUrl: 'test-value',
    } as never;
    const wire = orderMediaResponseRequest.jsonOrThrow(value);
    const roundTripped = orderMediaResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string mediaId', () => {
    const value = {
      mediaId: 42,
      name: 'test-value',
      contentType: 'test-value',
      language: 'test-value',
      signedUrl: 'test-value',
    } as unknown;
    expect(() => orderMediaResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
