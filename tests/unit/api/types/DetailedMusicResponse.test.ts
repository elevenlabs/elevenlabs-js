import { describe, it, expect } from '@jest/globals';
import {
  detailedMusicResponse,
  detailedMusicResponseRequest,
  detailedMusicResponseResponse,
} from '../../../../src/api/types/DetailedMusicResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('DetailedMusicResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      compositionPlan: {
        positiveGlobalStyles: ['test-value'],
        negativeGlobalStyles: ['test-value'],
        sections: [
          {
            sectionName: 'test-value',
            positiveLocalStyles: ['test-value'],
            negativeLocalStyles: ['test-value'],
            durationMs: 3000,
            lines: ['test-value'],
          },
        ],
      },
      songMetadata: {
        title: 'test-value',
        description: 'test-value',
        genres: ['test-value'],
        languages: ['test-value'],
        isExplicit: true,
      },
      wordsTimestamps: [{ word: 'test-value', startMs: 1, endMs: 1 }],
      waveformVisual: [1],
    } as never;
    const wire = detailedMusicResponseRequest.jsonOrThrow(value);
    const roundTripped = detailedMusicResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit waveformVisual', () => {
    const value = {
      compositionPlan: {
        positiveGlobalStyles: ['test-value'],
        negativeGlobalStyles: ['test-value'],
        sections: [
          {
            sectionName: 'test-value',
            positiveLocalStyles: ['test-value'],
            negativeLocalStyles: ['test-value'],
            durationMs: 3000,
            lines: ['test-value'],
          },
        ],
      },
      songMetadata: {
        title: 'test-value',
        description: 'test-value',
        genres: ['test-value'],
        languages: ['test-value'],
        isExplicit: true,
      },
      wordsTimestamps: [{ word: 'test-value', startMs: 1, endMs: 1 }],
    } as never;
    const wire = detailedMusicResponseRequest.jsonOrThrow(value);
    const roundTripped = detailedMusicResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
