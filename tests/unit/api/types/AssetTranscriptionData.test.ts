import { describe, it, expect } from '@jest/globals';
import {
  assetTranscriptionData,
  assetTranscriptionDataRequest,
  assetTranscriptionDataResponse,
} from '../../../../src/api/types/AssetTranscriptionData';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('AssetTranscriptionData', () => {
  it('round-trips fully populated', () => {
    const value = {
      languageCode: 'test-value',
      text: 'test-value',
      words: ['test-value'],
      wordStartTimesMs: [1],
      wordEndTimesMs: [1],
      wordSpeakerIds: ['test-value'],
    } as never;
    const wire = assetTranscriptionDataRequest.jsonOrThrow(value);
    const roundTripped = assetTranscriptionDataResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string languageCode', () => {
    const value = {
      languageCode: 42,
      text: 'test-value',
      words: ['test-value'],
      wordStartTimesMs: [1],
      wordEndTimesMs: [1],
      wordSpeakerIds: ['test-value'],
    } as unknown;
    expect(() => assetTranscriptionDataRequest.jsonOrThrow(value)).toThrow();
  });
});
