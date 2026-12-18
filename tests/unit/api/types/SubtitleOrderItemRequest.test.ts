import { describe, it, expect } from '@jest/globals';
import {
  subtitleOrderItemRequest,
  subtitleOrderItemRequestRequest,
  subtitleOrderItemRequestResponse,
} from '../../../../src/api/types/SubtitleOrderItemRequest';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SubtitleOrderItemRequest', () => {
  it('round-trips fully populated', () => {
    const value = {
      mediaIds: ['test-value'],
      sourceLanguage: 'test-value',
      destinationLanguages: ['test-value'],
      cueOptions: {
        minDurationMs: 2000,
        maxDurationMs: 4000,
        maxLinesPerCue: 1,
        maxCharsPerLine: 16,
        maxCharsPerS: 15,
        minGapBetweenCuesFrames: 0,
      },
      sdh: true,
      instructions: 'test-value',
    } as never;
    const wire = subtitleOrderItemRequestRequest.jsonOrThrow(value);
    const roundTripped = subtitleOrderItemRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit cueOptions', () => {
    const value = {
      mediaIds: ['test-value'],
      sourceLanguage: 'test-value',
      destinationLanguages: ['test-value'],
      sdh: true,
      instructions: 'test-value',
    } as never;
    const wire = subtitleOrderItemRequestRequest.jsonOrThrow(value);
    const roundTripped = subtitleOrderItemRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sdh', () => {
    const value = {
      mediaIds: ['test-value'],
      sourceLanguage: 'test-value',
      destinationLanguages: ['test-value'],
      cueOptions: {
        minDurationMs: 2000,
        maxDurationMs: 4000,
        maxLinesPerCue: 1,
        maxCharsPerLine: 16,
        maxCharsPerS: 15,
        minGapBetweenCuesFrames: 0,
      },
      instructions: 'test-value',
    } as never;
    const wire = subtitleOrderItemRequestRequest.jsonOrThrow(value);
    const roundTripped = subtitleOrderItemRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit instructions', () => {
    const value = {
      mediaIds: ['test-value'],
      sourceLanguage: 'test-value',
      destinationLanguages: ['test-value'],
      cueOptions: {
        minDurationMs: 2000,
        maxDurationMs: 4000,
        maxLinesPerCue: 1,
        maxCharsPerLine: 16,
        maxCharsPerS: 15,
        minGapBetweenCuesFrames: 0,
      },
      sdh: true,
    } as never;
    const wire = subtitleOrderItemRequestRequest.jsonOrThrow(value);
    const roundTripped = subtitleOrderItemRequestResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string sourceLanguage', () => {
    const value = {
      mediaIds: ['test-value'],
      sourceLanguage: 42,
      destinationLanguages: ['test-value'],
      cueOptions: {
        minDurationMs: 2000,
        maxDurationMs: 4000,
        maxLinesPerCue: 1,
        maxCharsPerLine: 16,
        maxCharsPerS: 15,
        minGapBetweenCuesFrames: 0,
      },
      sdh: true,
      instructions: 'test-value',
    } as unknown;
    expect(() => subtitleOrderItemRequestRequest.jsonOrThrow(value)).toThrow();
  });
});
