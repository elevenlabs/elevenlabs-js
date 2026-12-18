import { describe, it, expect } from '@jest/globals';
import {
  bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost,
  bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPostRequest,
  bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPostResponse,
} from '../../../../../../src/api/resources/audioNative/types/BodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost', () => {
  it('round-trips fully populated', () => {
    const value = { url: 'test-value', author: 'test-value', title: 'test-value' } as never;
    const wire =
      bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit author', () => {
    const value = { url: 'test-value', title: 'test-value' } as never;
    const wire =
      bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit title', () => {
    const value = { url: 'test-value', author: 'test-value' } as never;
    const wire =
      bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string url', () => {
    const value = { url: 42, author: 'test-value', title: 'test-value' } as unknown;
    expect(() =>
      bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
