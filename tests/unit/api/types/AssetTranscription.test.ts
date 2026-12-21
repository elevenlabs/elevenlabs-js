import { describe, it, expect } from '@jest/globals';
import {
  assetTranscription,
  assetTranscriptionRequest,
  assetTranscriptionResponse,
} from '../../../../src/api/types/AssetTranscription';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AssetTranscription', () => {
  it('round-trips fully populated', () => {
    const value = {
      status: 'processing',
      data: {
        languageCode: 'test-value',
        text: 'test-value',
        words: ['test-value'],
        wordStartTimesMs: [1],
        wordEndTimesMs: [1],
        wordSpeakerIds: ['test-value'],
      },
      updatedAtMs: 1,
    } as never;
    const wire = assetTranscriptionRequest.jsonOrThrow(value);
    const roundTripped = assetTranscriptionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit updatedAtMs', () => {
    const value = {
      status: 'processing',
      data: {
        languageCode: 'test-value',
        text: 'test-value',
        words: ['test-value'],
        wordStartTimesMs: [1],
        wordEndTimesMs: [1],
        wordSpeakerIds: ['test-value'],
      },
    } as never;
    const wire = assetTranscriptionRequest.jsonOrThrow(value);
    const roundTripped = assetTranscriptionResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
