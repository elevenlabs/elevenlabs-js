import { describe, it, expect } from '@jest/globals';
import {
  dubbingResource,
  dubbingResourceRequest,
  dubbingResourceResponse,
} from '../../../../src/api/types/DubbingResource';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DubbingResource', () => {
  it('round-trips fully populated', () => {
    const value = {
      id: 'test-value',
      version: 1,
      sourceLanguage: 'test-value',
      targetLanguages: ['test-value'],
      input: {
        src: 'test-value',
        contentType: 'test-value',
        bucketName: 'test-value',
        randomPathSlug: 'test-value',
        durationSecs: 1,
        isAudio: true,
        url: 'test-value',
      },
      background: {
        src: 'test-value',
        contentType: 'test-value',
        bucketName: 'test-value',
        randomPathSlug: 'test-value',
        durationSecs: 1,
        isAudio: true,
        url: 'test-value',
      },
      foreground: {
        src: 'test-value',
        contentType: 'test-value',
        bucketName: 'test-value',
        randomPathSlug: 'test-value',
        durationSecs: 1,
        isAudio: true,
        url: 'test-value',
      },
      speakerTracks: {
        key: {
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
        },
      },
      speakerSegments: {
        key: {
          id: 'test-value',
          startTime: 1,
          endTime: 1,
          text: 'test-value',
          subtitles: [{ startTime: 1, endTime: 1, lines: ['test-value'] }],
          dubs: {
            key: {
              startTime: 1,
              endTime: 1,
              text: 'test-value',
              subtitles: [{ startTime: 1, endTime: 1, lines: ['test-value'] }],
              audioStale: true,
              mediaRef: {
                src: 'test-value',
                contentType: 'test-value',
                bucketName: 'test-value',
                randomPathSlug: 'test-value',
                durationSecs: 1,
                isAudio: true,
                url: 'test-value',
              },
            },
          },
        },
      },
      renders: {
        key: {
          id: 'test-value',
          version: 1,
          language: 'test-value',
          type: 'mp4',
          mediaRef: {
            src: 'test-value',
            contentType: 'test-value',
            bucketName: 'test-value',
            randomPathSlug: 'test-value',
            durationSecs: 1,
            isAudio: true,
            url: 'test-value',
          },
          status: 'complete',
        },
      },
    } as never;
    const wire = dubbingResourceRequest.jsonOrThrow(value);
    const roundTripped = dubbingResourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      id: 42,
      version: 1,
      sourceLanguage: 'test-value',
      targetLanguages: ['test-value'],
      input: {
        src: 'test-value',
        contentType: 'test-value',
        bucketName: 'test-value',
        randomPathSlug: 'test-value',
        durationSecs: 1,
        isAudio: true,
        url: 'test-value',
      },
      background: {
        src: 'test-value',
        contentType: 'test-value',
        bucketName: 'test-value',
        randomPathSlug: 'test-value',
        durationSecs: 1,
        isAudio: true,
        url: 'test-value',
      },
      foreground: {
        src: 'test-value',
        contentType: 'test-value',
        bucketName: 'test-value',
        randomPathSlug: 'test-value',
        durationSecs: 1,
        isAudio: true,
        url: 'test-value',
      },
      speakerTracks: {
        key: {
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
        },
      },
      speakerSegments: {
        key: {
          id: 'test-value',
          startTime: 1,
          endTime: 1,
          text: 'test-value',
          subtitles: [{ startTime: 1, endTime: 1, lines: ['test-value'] }],
          dubs: {
            key: {
              startTime: 1,
              endTime: 1,
              text: 'test-value',
              subtitles: [{ startTime: 1, endTime: 1, lines: ['test-value'] }],
              audioStale: true,
              mediaRef: {
                src: 'test-value',
                contentType: 'test-value',
                bucketName: 'test-value',
                randomPathSlug: 'test-value',
                durationSecs: 1,
                isAudio: true,
                url: 'test-value',
              },
            },
          },
        },
      },
      renders: {
        key: {
          id: 'test-value',
          version: 1,
          language: 'test-value',
          type: 'mp4',
          mediaRef: {
            src: 'test-value',
            contentType: 'test-value',
            bucketName: 'test-value',
            randomPathSlug: 'test-value',
            durationSecs: 1,
            isAudio: true,
            url: 'test-value',
          },
          status: 'complete',
        },
      },
    } as unknown;
    expect(() => dubbingResourceRequest.jsonOrThrow(value)).toThrow();
  });
});
