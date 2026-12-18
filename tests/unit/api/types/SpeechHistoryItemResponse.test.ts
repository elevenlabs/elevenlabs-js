import { describe, it, expect } from '@jest/globals';
import {
  speechHistoryItemResponse,
  speechHistoryItemResponseRequest,
  speechHistoryItemResponseResponse,
} from '../../../../src/api/types/SpeechHistoryItemResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SpeechHistoryItemResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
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
    } as never;
    const wire = speechHistoryItemResponseRequest.jsonOrThrow(value);
    const roundTripped = speechHistoryItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit requestId', () => {
    const value = {
      historyItemId: 'test-value',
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
    } as never;
    const wire = speechHistoryItemResponseRequest.jsonOrThrow(value);
    const roundTripped = speechHistoryItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceId', () => {
    const value = {
      historyItemId: 'test-value',
      requestId: 'test-value',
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
    } as never;
    const wire = speechHistoryItemResponseRequest.jsonOrThrow(value);
    const roundTripped = speechHistoryItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit modelId', () => {
    const value = {
      historyItemId: 'test-value',
      requestId: 'test-value',
      voiceId: 'test-value',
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
    } as never;
    const wire = speechHistoryItemResponseRequest.jsonOrThrow(value);
    const roundTripped = speechHistoryItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceName', () => {
    const value = {
      historyItemId: 'test-value',
      requestId: 'test-value',
      voiceId: 'test-value',
      modelId: 'test-value',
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
    } as never;
    const wire = speechHistoryItemResponseRequest.jsonOrThrow(value);
    const roundTripped = speechHistoryItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceCategory', () => {
    const value = {
      historyItemId: 'test-value',
      requestId: 'test-value',
      voiceId: 'test-value',
      modelId: 'test-value',
      voiceName: 'test-value',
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
    } as never;
    const wire = speechHistoryItemResponseRequest.jsonOrThrow(value);
    const roundTripped = speechHistoryItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit text', () => {
    const value = {
      historyItemId: 'test-value',
      requestId: 'test-value',
      voiceId: 'test-value',
      modelId: 'test-value',
      voiceName: 'test-value',
      voiceCategory: 'premade',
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
    } as never;
    const wire = speechHistoryItemResponseRequest.jsonOrThrow(value);
    const roundTripped = speechHistoryItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit state', () => {
    const value = {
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
    } as never;
    const wire = speechHistoryItemResponseRequest.jsonOrThrow(value);
    const roundTripped = speechHistoryItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit settings', () => {
    const value = {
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
    } as never;
    const wire = speechHistoryItemResponseRequest.jsonOrThrow(value);
    const roundTripped = speechHistoryItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit shareLinkId', () => {
    const value = {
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
    } as never;
    const wire = speechHistoryItemResponseRequest.jsonOrThrow(value);
    const roundTripped = speechHistoryItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit source', () => {
    const value = {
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
    } as never;
    const wire = speechHistoryItemResponseRequest.jsonOrThrow(value);
    const roundTripped = speechHistoryItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit alignments', () => {
    const value = {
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
      dialogue: [{ text: 'test-value', voiceId: 'test-value', voiceName: 'test-value' }],
      outputFormat: 'test-value',
    } as never;
    const wire = speechHistoryItemResponseRequest.jsonOrThrow(value);
    const roundTripped = speechHistoryItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit dialogue', () => {
    const value = {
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
      outputFormat: 'test-value',
    } as never;
    const wire = speechHistoryItemResponseRequest.jsonOrThrow(value);
    const roundTripped = speechHistoryItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit outputFormat', () => {
    const value = {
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
    } as never;
    const wire = speechHistoryItemResponseRequest.jsonOrThrow(value);
    const roundTripped = speechHistoryItemResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string historyItemId', () => {
    const value = {
      historyItemId: 42,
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
    } as unknown;
    expect(() => speechHistoryItemResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
