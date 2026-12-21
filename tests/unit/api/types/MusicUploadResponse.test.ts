import { describe, it, expect } from '@jest/globals';
import {
  musicUploadResponse,
  musicUploadResponseRequest,
  musicUploadResponseResponse,
} from '../../../../src/api/types/MusicUploadResponse';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('MusicUploadResponse', () => {
  it('round-trips fully populated', () => {
    const value = {
      songId: 'test-value',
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
      wordsTimestamps: [{ word: 'test-value', startMs: 1, endMs: 1 }],
      waveformVisual: [1],
    } as never;
    const wire = musicUploadResponseRequest.jsonOrThrow(value);
    const roundTripped = musicUploadResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit compositionPlan', () => {
    const value = {
      songId: 'test-value',
      wordsTimestamps: [{ word: 'test-value', startMs: 1, endMs: 1 }],
      waveformVisual: [1],
    } as never;
    const wire = musicUploadResponseRequest.jsonOrThrow(value);
    const roundTripped = musicUploadResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit wordsTimestamps', () => {
    const value = {
      songId: 'test-value',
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
      waveformVisual: [1],
    } as never;
    const wire = musicUploadResponseRequest.jsonOrThrow(value);
    const roundTripped = musicUploadResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit waveformVisual', () => {
    const value = {
      songId: 'test-value',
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
      wordsTimestamps: [{ word: 'test-value', startMs: 1, endMs: 1 }],
    } as never;
    const wire = musicUploadResponseRequest.jsonOrThrow(value);
    const roundTripped = musicUploadResponseResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string songId', () => {
    const value = {
      songId: 42,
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
      wordsTimestamps: [{ word: 'test-value', startMs: 1, endMs: 1 }],
      waveformVisual: [1],
    } as unknown;
    expect(() => musicUploadResponseRequest.jsonOrThrow(value)).toThrow();
  });
});
