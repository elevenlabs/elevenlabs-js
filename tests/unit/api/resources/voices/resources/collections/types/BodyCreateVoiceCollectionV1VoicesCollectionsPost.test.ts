import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateVoiceCollectionV1VoicesCollectionsPost,
  bodyCreateVoiceCollectionV1VoicesCollectionsPostRequest,
  bodyCreateVoiceCollectionV1VoicesCollectionsPostResponse,
} from '../../../../../../../../src/api/resources/voices/resources/collections/types/BodyCreateVoiceCollectionV1VoicesCollectionsPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateVoiceCollectionV1VoicesCollectionsPost', () => {
  it('round-trips fully populated', () => {
    const value = { title: 'test-value', icon: 'test-value' } as never;
    const wire = bodyCreateVoiceCollectionV1VoicesCollectionsPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateVoiceCollectionV1VoicesCollectionsPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string title', () => {
    const value = { title: 42, icon: 'test-value' } as unknown;
    expect(() =>
      bodyCreateVoiceCollectionV1VoicesCollectionsPostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
