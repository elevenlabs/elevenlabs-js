import { describe, it, expect } from '@jest/globals';
import {
  bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch,
  bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchRequest,
  bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchResponse,
} from '../../../../../../../../src/api/resources/voices/resources/collections/types/BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatch', () => {
  it('round-trips fully populated', () => {
    const value = { title: 'test-value', icon: 'test-value' } as never;
    const wire =
      bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit title', () => {
    const value = { icon: 'test-value' } as never;
    const wire =
      bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit icon', () => {
    const value = { title: 'test-value' } as never;
    const wire =
      bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateVoiceCollectionV1VoicesCollectionsCollectionIdPatchResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
