import { describe, it, expect } from '@jest/globals';
import {
  bodyAudioIsolationV1AudioIsolationPost,
  bodyAudioIsolationV1AudioIsolationPostRequest,
  bodyAudioIsolationV1AudioIsolationPostResponse,
} from '../../../../../../src/api/resources/audioIsolation/types/BodyAudioIsolationV1AudioIsolationPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyAudioIsolationV1AudioIsolationPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      audio: new ArrayBuffer(0),
      fileFormat: 'pcm_s16le_16',
      previewB64: 'test-value',
    } as never;
    const wire = bodyAudioIsolationV1AudioIsolationPostRequest.jsonOrThrow(value);
    const roundTripped = bodyAudioIsolationV1AudioIsolationPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fileFormat', () => {
    const value = { audio: new ArrayBuffer(0), previewB64: 'test-value' } as never;
    const wire = bodyAudioIsolationV1AudioIsolationPostRequest.jsonOrThrow(value);
    const roundTripped = bodyAudioIsolationV1AudioIsolationPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit previewB64', () => {
    const value = { audio: new ArrayBuffer(0), fileFormat: 'pcm_s16le_16' } as never;
    const wire = bodyAudioIsolationV1AudioIsolationPostRequest.jsonOrThrow(value);
    const roundTripped = bodyAudioIsolationV1AudioIsolationPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
