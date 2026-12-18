import { describe, it, expect } from '@jest/globals';
import {
  bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatch,
  bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchRequest,
  bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchResponse,
} from '../../../../src/api/types/BodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatch';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatch', () => {
  it('round-trips fully populated', () => {
    const value = {
      speakerName: 'test-value',
      voiceId: 'test-value',
      voiceStability: 1,
      voiceSimilarity: 1,
      voiceStyle: 1,
      languages: ['test-value'],
    } as never;
    const wire =
      bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit speakerName', () => {
    const value = {
      voiceId: 'test-value',
      voiceStability: 1,
      voiceSimilarity: 1,
      voiceStyle: 1,
      languages: ['test-value'],
    } as never;
    const wire =
      bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceId', () => {
    const value = {
      speakerName: 'test-value',
      voiceStability: 1,
      voiceSimilarity: 1,
      voiceStyle: 1,
      languages: ['test-value'],
    } as never;
    const wire =
      bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceStability', () => {
    const value = {
      speakerName: 'test-value',
      voiceId: 'test-value',
      voiceSimilarity: 1,
      voiceStyle: 1,
      languages: ['test-value'],
    } as never;
    const wire =
      bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceSimilarity', () => {
    const value = {
      speakerName: 'test-value',
      voiceId: 'test-value',
      voiceStability: 1,
      voiceStyle: 1,
      languages: ['test-value'],
    } as never;
    const wire =
      bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceStyle', () => {
    const value = {
      speakerName: 'test-value',
      voiceId: 'test-value',
      voiceStability: 1,
      voiceSimilarity: 1,
      languages: ['test-value'],
    } as never;
    const wire =
      bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit languages', () => {
    const value = {
      speakerName: 'test-value',
      voiceId: 'test-value',
      voiceStability: 1,
      voiceSimilarity: 1,
      voiceStyle: 1,
    } as never;
    const wire =
      bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchRequest.jsonOrThrow(
        value,
      );
    const roundTripped =
      bodyUpdateMetadataForASpeakerV1DubbingResourceDubbingIdSpeakerSpeakerIdPatchResponse.parseOrThrow(
        wire,
      );
    expect(roundTripped).toEqual(value);
  });
});
