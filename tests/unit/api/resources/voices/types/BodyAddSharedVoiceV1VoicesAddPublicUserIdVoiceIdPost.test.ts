import { describe, it, expect } from '@jest/globals';
import {
  bodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost,
  bodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostRequest,
  bodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostResponse,
} from '../../../../../../src/api/resources/voices/types/BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPost', () => {
  it('round-trips fully populated', () => {
    const value = { newName: 'test-value', bookmarked: true } as never;
    const wire = bodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit bookmarked', () => {
    const value = { newName: 'test-value' } as never;
    const wire = bodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string newName', () => {
    const value = { newName: 42, bookmarked: true } as unknown;
    expect(() =>
      bodyAddSharedVoiceV1VoicesAddPublicUserIdVoiceIdPostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
