import { describe, it, expect } from '@jest/globals';
import {
  bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost,
  bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPostRequest,
  bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPostResponse,
} from '../../../../../../src/api/resources/audioNative/types/BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost', () => {
  it('round-trips fully populated', () => {
    const value = { file: new ArrayBuffer(0), autoConvert: true, autoPublish: true } as never;
    const wire =
      bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit file', () => {
    const value = { autoConvert: true, autoPublish: true } as never;
    const wire =
      bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoConvert', () => {
    const value = { file: new ArrayBuffer(0), autoPublish: true } as never;
    const wire =
      bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoPublish', () => {
    const value = { file: new ArrayBuffer(0), autoConvert: true } as never;
    const wire =
      bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPostRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPostResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
