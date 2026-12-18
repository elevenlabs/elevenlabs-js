import { describe, it, expect } from '@jest/globals';
import {
  srtExportOptions,
  srtExportOptionsRequest,
  srtExportOptionsResponse,
} from '../../../../src/api/types/SrtExportOptions';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('SrtExportOptions', () => {
  it('round-trips fully populated', () => {
    const value = {
      maxCharactersPerLine: 1,
      includeSpeakers: true,
      includeTimestamps: true,
      segmentOnSilenceLongerThanS: 1,
      maxSegmentDurationS: 1,
      maxSegmentChars: 1,
    } as never;
    const wire = srtExportOptionsRequest.jsonOrThrow(value);
    const roundTripped = srtExportOptionsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxCharactersPerLine', () => {
    const value = {
      includeSpeakers: true,
      includeTimestamps: true,
      segmentOnSilenceLongerThanS: 1,
      maxSegmentDurationS: 1,
      maxSegmentChars: 1,
    } as never;
    const wire = srtExportOptionsRequest.jsonOrThrow(value);
    const roundTripped = srtExportOptionsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit includeSpeakers', () => {
    const value = {
      maxCharactersPerLine: 1,
      includeTimestamps: true,
      segmentOnSilenceLongerThanS: 1,
      maxSegmentDurationS: 1,
      maxSegmentChars: 1,
    } as never;
    const wire = srtExportOptionsRequest.jsonOrThrow(value);
    const roundTripped = srtExportOptionsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit includeTimestamps', () => {
    const value = {
      maxCharactersPerLine: 1,
      includeSpeakers: true,
      segmentOnSilenceLongerThanS: 1,
      maxSegmentDurationS: 1,
      maxSegmentChars: 1,
    } as never;
    const wire = srtExportOptionsRequest.jsonOrThrow(value);
    const roundTripped = srtExportOptionsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit segmentOnSilenceLongerThanS', () => {
    const value = {
      maxCharactersPerLine: 1,
      includeSpeakers: true,
      includeTimestamps: true,
      maxSegmentDurationS: 1,
      maxSegmentChars: 1,
    } as never;
    const wire = srtExportOptionsRequest.jsonOrThrow(value);
    const roundTripped = srtExportOptionsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxSegmentDurationS', () => {
    const value = {
      maxCharactersPerLine: 1,
      includeSpeakers: true,
      includeTimestamps: true,
      segmentOnSilenceLongerThanS: 1,
      maxSegmentChars: 1,
    } as never;
    const wire = srtExportOptionsRequest.jsonOrThrow(value);
    const roundTripped = srtExportOptionsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxSegmentChars', () => {
    const value = {
      maxCharactersPerLine: 1,
      includeSpeakers: true,
      includeTimestamps: true,
      segmentOnSilenceLongerThanS: 1,
      maxSegmentDurationS: 1,
    } as never;
    const wire = srtExportOptionsRequest.jsonOrThrow(value);
    const roundTripped = srtExportOptionsResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
