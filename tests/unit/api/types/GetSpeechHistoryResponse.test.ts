import { describe, it, expect } from '@jest/globals';
import {
  getSpeechHistoryResponse,
  getSpeechHistoryResponseRequest,
  getSpeechHistoryResponseResponse,
} from '../../../../src/api/types/GetSpeechHistoryResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetSpeechHistoryResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      history: [
        {
          historyItemId: 'test-value',
          requestId: 'test-value',
          voiceId: 'test-value',
          modelId: 'test-value',
          voiceName: 'test-value',
          voiceCategory: 'premade',
          text: 'test-value',
          dateUnix: 1,
          characterCountChangeFrom: 1,
          characterCountChangeTo: 1,
          contentType: 'test-value',
          state: {},
          settings: { key: {} },
          shareLinkId: 'test-value',
          source: 'TTS',
          alignments: {
            alignment: {
              characters: ['test-value'],
              characterStartTimesSeconds: [1],
              characterEndTimesSeconds: [1],
            },
            normalizedAlignment: {
              characters: ['test-value'],
              characterStartTimesSeconds: [1],
              characterEndTimesSeconds: [1],
            },
          },
          dialogue: [{ text: 'test-value', voiceId: 'test-value', voiceName: 'test-value' }],
          outputFormat: 'test-value',
        },
      ],
      lastHistoryItemId: 'test-value',
      hasMore: true,
      scannedUntil: 1,
    } as never;
    const wire = getSpeechHistoryResponseRequest.jsonOrThrow(value);
    const roundTripped = getSpeechHistoryResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit lastHistoryItemId', () => {
    const value = {
      history: [
        {
          historyItemId: 'test-value',
          requestId: 'test-value',
          voiceId: 'test-value',
          modelId: 'test-value',
          voiceName: 'test-value',
          voiceCategory: 'premade',
          text: 'test-value',
          dateUnix: 1,
          characterCountChangeFrom: 1,
          characterCountChangeTo: 1,
          contentType: 'test-value',
          state: {},
          settings: { key: {} },
          shareLinkId: 'test-value',
          source: 'TTS',
          alignments: {
            alignment: {
              characters: ['test-value'],
              characterStartTimesSeconds: [1],
              characterEndTimesSeconds: [1],
            },
            normalizedAlignment: {
              characters: ['test-value'],
              characterStartTimesSeconds: [1],
              characterEndTimesSeconds: [1],
            },
          },
          dialogue: [{ text: 'test-value', voiceId: 'test-value', voiceName: 'test-value' }],
          outputFormat: 'test-value',
        },
      ],
      hasMore: true,
      scannedUntil: 1,
    } as never;
    const wire = getSpeechHistoryResponseRequest.jsonOrThrow(value);
    const roundTripped = getSpeechHistoryResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scannedUntil', () => {
    const value = {
      history: [
        {
          historyItemId: 'test-value',
          requestId: 'test-value',
          voiceId: 'test-value',
          modelId: 'test-value',
          voiceName: 'test-value',
          voiceCategory: 'premade',
          text: 'test-value',
          dateUnix: 1,
          characterCountChangeFrom: 1,
          characterCountChangeTo: 1,
          contentType: 'test-value',
          state: {},
          settings: { key: {} },
          shareLinkId: 'test-value',
          source: 'TTS',
          alignments: {
            alignment: {
              characters: ['test-value'],
              characterStartTimesSeconds: [1],
              characterEndTimesSeconds: [1],
            },
            normalizedAlignment: {
              characters: ['test-value'],
              characterStartTimesSeconds: [1],
              characterEndTimesSeconds: [1],
            },
          },
          dialogue: [{ text: 'test-value', voiceId: 'test-value', voiceName: 'test-value' }],
          outputFormat: 'test-value',
        },
      ],
      lastHistoryItemId: 'test-value',
      hasMore: true,
    } as never;
    const wire = getSpeechHistoryResponseRequest.jsonOrThrow(value);
    const roundTripped = getSpeechHistoryResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
