import { describe, it, expect } from '@jest/globals';
import {
  assetResponse,
  assetResponseRequest,
  assetResponseResponse,
} from '../../../../src/api/types/AssetResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AssetResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      assetId: 'test-value',
      name: 'test-value',
      mimeType: 'test-value',
      createdAtUnix: 1,
      contentUrl: 'test-value',
    } as never;
    const wire = assetResponseRequest.jsonOrThrow(value);
    const roundTripped = assetResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string assetId', () => {
    const value = {
      assetId: 42,
      name: 'test-value',
      mimeType: 'test-value',
      createdAtUnix: 1,
      contentUrl: 'test-value',
    } as unknown;
    expect(() => assetResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
