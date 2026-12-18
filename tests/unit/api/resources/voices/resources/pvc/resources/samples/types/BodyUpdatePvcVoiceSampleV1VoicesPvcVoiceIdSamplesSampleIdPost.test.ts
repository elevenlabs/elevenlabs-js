import { describe, it, expect } from '@jest/globals';
import {
  bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost,
  bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostRequest,
  bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostResponse,
} from '../../../../../../../../../../src/api/resources/voices/resources/pvc/resources/samples/types/BodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      removeBackgroundNoise: true,
      selectedSpeakerIds: ['test-value'],
      trimStartTime: 1,
      trimEndTime: 1,
      fileName: 'test-value',
    } as never;
    const wire =
      bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit removeBackgroundNoise', () => {
    const value = {
      selectedSpeakerIds: ['test-value'],
      trimStartTime: 1,
      trimEndTime: 1,
      fileName: 'test-value',
    } as never;
    const wire =
      bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit selectedSpeakerIds', () => {
    const value = {
      removeBackgroundNoise: true,
      trimStartTime: 1,
      trimEndTime: 1,
      fileName: 'test-value',
    } as never;
    const wire =
      bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit trimStartTime', () => {
    const value = {
      removeBackgroundNoise: true,
      selectedSpeakerIds: ['test-value'],
      trimEndTime: 1,
      fileName: 'test-value',
    } as never;
    const wire =
      bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit trimEndTime', () => {
    const value = {
      removeBackgroundNoise: true,
      selectedSpeakerIds: ['test-value'],
      trimStartTime: 1,
      fileName: 'test-value',
    } as never;
    const wire =
      bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fileName', () => {
    const value = {
      removeBackgroundNoise: true,
      selectedSpeakerIds: ['test-value'],
      trimStartTime: 1,
      trimEndTime: 1,
    } as never;
    const wire =
      bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyUpdatePvcVoiceSampleV1VoicesPvcVoiceIdSamplesSampleIdPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
