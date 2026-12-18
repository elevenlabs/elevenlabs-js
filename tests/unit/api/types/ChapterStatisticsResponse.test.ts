import { describe, it, expect } from '@jest/globals';
import {
  chapterStatisticsResponse,
  chapterStatisticsResponseRequest,
  chapterStatisticsResponseResponse,
} from '../../../../src/api/types/ChapterStatisticsResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ChapterStatisticsResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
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
    } as never;
    const wire = chapterStatisticsResponseRequest.jsonOrThrow(value);
    const roundTripped = chapterStatisticsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit creditsNeededToConvert', () => {
    const value = {
      charactersUnconverted: 1,
      charactersConverted: 1,
      paragraphsConverted: 1,
      paragraphsUnconverted: 1,
      voiceStatistics: [
        {
          projectVoiceRefId: 'test-value',
          charactersUnconverted: 1,
          charactersConverted: 1,
          creditsNeededToConvert: 1,
          voiceId: 'test-value',
        },
      ],
    } as never;
    const wire = chapterStatisticsResponseRequest.jsonOrThrow(value);
    const roundTripped = chapterStatisticsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit voiceStatistics', () => {
    const value = {
      charactersUnconverted: 1,
      charactersConverted: 1,
      paragraphsConverted: 1,
      paragraphsUnconverted: 1,
      creditsNeededToConvert: 1,
    } as never;
    const wire = chapterStatisticsResponseRequest.jsonOrThrow(value);
    const roundTripped = chapterStatisticsResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-numeric charactersUnconverted', () => {
    const value = {
      charactersUnconverted: 'not-a-number',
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
    } as unknown;
    expect(() => chapterStatisticsResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
