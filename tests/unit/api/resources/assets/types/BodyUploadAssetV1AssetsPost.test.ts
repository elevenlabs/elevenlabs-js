import { describe, it, expect } from '@jest/globals';
import {
  bodyUploadAssetV1AssetsPost,
  bodyUploadAssetV1AssetsPostRequest,
  bodyUploadAssetV1AssetsPostResponse,
} from '../../../../../../src/api/resources/assets/types/BodyUploadAssetV1AssetsPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUploadAssetV1AssetsPost', () => {
  it('round-trips fully populated', () => {
    const value = { asset: new ArrayBuffer(0), name: 'test-value' } as never;
    const wire = bodyUploadAssetV1AssetsPostRequest.jsonOrThrow(value);
    const roundTripped = bodyUploadAssetV1AssetsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string name', () => {
    const value = { asset: new ArrayBuffer(0), name: 42 } as unknown;
    expect(() => bodyUploadAssetV1AssetsPostRequest.jsonOrThrow(value)).toThrow();
  });
});
