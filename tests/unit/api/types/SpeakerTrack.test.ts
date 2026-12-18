import { describe, it, expect } from '@jest/globals';
import {
  speakerTrack,
  speakerTrackRequest,
  speakerTrackResponse,
} from '../../../../src/api/types/SpeakerTrack';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SpeakerTrack', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      mediaRef: {
        src: 'test-value',
        contentType: 'test-value',
        bucketName: 'test-value',
        randomPathSlug: 'test-value',
        durationSecs: 1,
        isAudio: true,
        url: 'test-value',
      },
      speakerName: 'test-value',
      voices: { key: 'test-value' },
      segments: ['test-value'],
    } as never;
    const wire = speakerTrackRequest.jsonOrThrow(value);
    const roundTripped = speakerTrackResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      mediaRef: {
        src: 'test-value',
        contentType: 'test-value',
        bucketName: 'test-value',
        randomPathSlug: 'test-value',
        durationSecs: 1,
        isAudio: true,
        url: 'test-value',
      },
      speakerName: 'test-value',
      voices: { key: 'test-value' },
      segments: ['test-value'],
    } as unknown;
    expect(() => speakerTrackRequest.jsonOrThrow(value)).toThrow();
  });
});
