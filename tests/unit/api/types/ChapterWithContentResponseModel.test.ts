import { describe, it, expect } from '@jest/globals';
import {
  chapterWithContentResponseModel,
  chapterWithContentResponseModelRequest,
  chapterWithContentResponseModelResponse,
} from '../../../../src/api/types/ChapterWithContentResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ChapterWithContentResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      chapterId: 'test-value',
      name: 'test-value',
      lastConversionDateUnix: 1,
      conversionProgress: 1,
      canBeDownloaded: true,
      state: 'default',
      hasVideo: true,
      hasVisualContent: true,
      voiceIds: ['test-value'],
      statistics: {
        charactersUnconverted: 1,
        charactersConverted: 1,
        paragraphsConverted: 1,
        paragraphsUnconverted: 1,
        creditsNeededToConvert: 1,
        voiceStatistics: [
          {
            projectVoiceRefId: 'test-value',
            charactersUnconverted: 1,
            charactersConverted: 1,
            creditsNeededToConvert: 1,
            voiceId: 'test-value',
          },
        ],
      },
      lastConversionError: 'test-value',
      content: {
        blocks: [
          {
            blockId: 'test-value',
            nodes: [
              {
                projectVoiceRefId: 'test-value',
                text: 'test-value',
                voiceId: 'test-value',
                type: 'tts_node',
              },
            ],
          },
        ],
      },
    } as never;
    const wire = chapterWithContentResponseModelRequest.jsonOrThrow(value);
    const roundTripped = chapterWithContentResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit lastConversionDateUnix', () => {
    const value = {
      chapterId: 'test-value',
      name: 'test-value',
      conversionProgress: 1,
      canBeDownloaded: true,
      state: 'default',
      hasVideo: true,
      hasVisualContent: true,
      voiceIds: ['test-value'],
      statistics: {
        charactersUnconverted: 1,
        charactersConverted: 1,
        paragraphsConverted: 1,
        paragraphsUnconverted: 1,
        creditsNeededToConvert: 1,
        voiceStatistics: [
          {
            projectVoiceRefId: 'test-value',
            charactersUnconverted: 1,
            charactersConverted: 1,
            creditsNeededToConvert: 1,
            voiceId: 'test-value',
          },
        ],
      },
      lastConversionError: 'test-value',
      content: {
        blocks: [
          {
            blockId: 'test-value',
            nodes: [
              {
                projectVoiceRefId: 'test-value',
                text: 'test-value',
                voiceId: 'test-value',
                type: 'tts_node',
              },
            ],
          },
        ],
      },
    } as never;
    const wire = chapterWithContentResponseModelRequest.jsonOrThrow(value);
    const roundTripped = chapterWithContentResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit conversionProgress', () => {
    const value = {
      chapterId: 'test-value',
      name: 'test-value',
      lastConversionDateUnix: 1,
      canBeDownloaded: true,
      state: 'default',
      hasVideo: true,
      hasVisualContent: true,
      voiceIds: ['test-value'],
      statistics: {
        charactersUnconverted: 1,
        charactersConverted: 1,
        paragraphsConverted: 1,
        paragraphsUnconverted: 1,
        creditsNeededToConvert: 1,
        voiceStatistics: [
          {
            projectVoiceRefId: 'test-value',
            charactersUnconverted: 1,
            charactersConverted: 1,
            creditsNeededToConvert: 1,
            voiceId: 'test-value',
          },
        ],
      },
      lastConversionError: 'test-value',
      content: {
        blocks: [
          {
            blockId: 'test-value',
            nodes: [
              {
                projectVoiceRefId: 'test-value',
                text: 'test-value',
                voiceId: 'test-value',
                type: 'tts_node',
              },
            ],
          },
        ],
      },
    } as never;
    const wire = chapterWithContentResponseModelRequest.jsonOrThrow(value);
    const roundTripped = chapterWithContentResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasVideo', () => {
    const value = {
      chapterId: 'test-value',
      name: 'test-value',
      lastConversionDateUnix: 1,
      conversionProgress: 1,
      canBeDownloaded: true,
      state: 'default',
      hasVisualContent: true,
      voiceIds: ['test-value'],
      statistics: {
        charactersUnconverted: 1,
        charactersConverted: 1,
        paragraphsConverted: 1,
        paragraphsUnconverted: 1,
        creditsNeededToConvert: 1,
        voiceStatistics: [
          {
            projectVoiceRefId: 'test-value',
            charactersUnconverted: 1,
            charactersConverted: 1,
            creditsNeededToConvert: 1,
            voiceId: 'test-value',
          },
        ],
      },
      lastConversionError: 'test-value',
      content: {
        blocks: [
          {
            blockId: 'test-value',
            nodes: [
              {
                projectVoiceRefId: 'test-value',
                text: 'test-value',
                voiceId: 'test-value',
                type: 'tts_node',
              },
            ],
          },
        ],
      },
    } as never;
    const wire = chapterWithContentResponseModelRequest.jsonOrThrow(value);
    const roundTripped = chapterWithContentResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasVisualContent', () => {
    const value = {
      chapterId: 'test-value',
      name: 'test-value',
      lastConversionDateUnix: 1,
      conversionProgress: 1,
      canBeDownloaded: true,
      state: 'default',
      hasVideo: true,
      voiceIds: ['test-value'],
      statistics: {
        charactersUnconverted: 1,
        charactersConverted: 1,
        paragraphsConverted: 1,
        paragraphsUnconverted: 1,
        creditsNeededToConvert: 1,
        voiceStatistics: [
          {
            projectVoiceRefId: 'test-value',
            charactersUnconverted: 1,
            charactersConverted: 1,
            creditsNeededToConvert: 1,
            voiceId: 'test-value',
          },
        ],
      },
      lastConversionError: 'test-value',
      content: {
        blocks: [
          {
            blockId: 'test-value',
            nodes: [
              {
                projectVoiceRefId: 'test-value',
                text: 'test-value',
                voiceId: 'test-value',
                type: 'tts_node',
              },
            ],
          },
        ],
      },
    } as never;
    const wire = chapterWithContentResponseModelRequest.jsonOrThrow(value);
    const roundTripped = chapterWithContentResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceIds', () => {
    const value = {
      chapterId: 'test-value',
      name: 'test-value',
      lastConversionDateUnix: 1,
      conversionProgress: 1,
      canBeDownloaded: true,
      state: 'default',
      hasVideo: true,
      hasVisualContent: true,
      statistics: {
        charactersUnconverted: 1,
        charactersConverted: 1,
        paragraphsConverted: 1,
        paragraphsUnconverted: 1,
        creditsNeededToConvert: 1,
        voiceStatistics: [
          {
            projectVoiceRefId: 'test-value',
            charactersUnconverted: 1,
            charactersConverted: 1,
            creditsNeededToConvert: 1,
            voiceId: 'test-value',
          },
        ],
      },
      lastConversionError: 'test-value',
      content: {
        blocks: [
          {
            blockId: 'test-value',
            nodes: [
              {
                projectVoiceRefId: 'test-value',
                text: 'test-value',
                voiceId: 'test-value',
                type: 'tts_node',
              },
            ],
          },
        ],
      },
    } as never;
    const wire = chapterWithContentResponseModelRequest.jsonOrThrow(value);
    const roundTripped = chapterWithContentResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit statistics', () => {
    const value = {
      chapterId: 'test-value',
      name: 'test-value',
      lastConversionDateUnix: 1,
      conversionProgress: 1,
      canBeDownloaded: true,
      state: 'default',
      hasVideo: true,
      hasVisualContent: true,
      voiceIds: ['test-value'],
      lastConversionError: 'test-value',
      content: {
        blocks: [
          {
            blockId: 'test-value',
            nodes: [
              {
                projectVoiceRefId: 'test-value',
                text: 'test-value',
                voiceId: 'test-value',
                type: 'tts_node',
              },
            ],
          },
        ],
      },
    } as never;
    const wire = chapterWithContentResponseModelRequest.jsonOrThrow(value);
    const roundTripped = chapterWithContentResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit lastConversionError', () => {
    const value = {
      chapterId: 'test-value',
      name: 'test-value',
      lastConversionDateUnix: 1,
      conversionProgress: 1,
      canBeDownloaded: true,
      state: 'default',
      hasVideo: true,
      hasVisualContent: true,
      voiceIds: ['test-value'],
      statistics: {
        charactersUnconverted: 1,
        charactersConverted: 1,
        paragraphsConverted: 1,
        paragraphsUnconverted: 1,
        creditsNeededToConvert: 1,
        voiceStatistics: [
          {
            projectVoiceRefId: 'test-value',
            charactersUnconverted: 1,
            charactersConverted: 1,
            creditsNeededToConvert: 1,
            voiceId: 'test-value',
          },
        ],
      },
      content: {
        blocks: [
          {
            blockId: 'test-value',
            nodes: [
              {
                projectVoiceRefId: 'test-value',
                text: 'test-value',
                voiceId: 'test-value',
                type: 'tts_node',
              },
            ],
          },
        ],
      },
    } as never;
    const wire = chapterWithContentResponseModelRequest.jsonOrThrow(value);
    const roundTripped = chapterWithContentResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string chapterId', () => {
    const value = {
      chapterId: 42,
      name: 'test-value',
      lastConversionDateUnix: 1,
      conversionProgress: 1,
      canBeDownloaded: true,
      state: 'default',
      hasVideo: true,
      hasVisualContent: true,
      voiceIds: ['test-value'],
      statistics: {
        charactersUnconverted: 1,
        charactersConverted: 1,
        paragraphsConverted: 1,
        paragraphsUnconverted: 1,
        creditsNeededToConvert: 1,
        voiceStatistics: [
          {
            projectVoiceRefId: 'test-value',
            charactersUnconverted: 1,
            charactersConverted: 1,
            creditsNeededToConvert: 1,
            voiceId: 'test-value',
          },
        ],
      },
      lastConversionError: 'test-value',
      content: {
        blocks: [
          {
            blockId: 'test-value',
            nodes: [
              {
                projectVoiceRefId: 'test-value',
                text: 'test-value',
                voiceId: 'test-value',
                type: 'tts_node',
              },
            ],
          },
        ],
      },
    } as unknown;
    expect(() => chapterWithContentResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
