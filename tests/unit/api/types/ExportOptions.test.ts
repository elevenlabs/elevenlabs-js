import { describe, it, expect } from '@jest/globals';
import {
  exportOptions,
  exportOptionsRequest,
  exportOptionsResponse,
} from '../../../../src/api/types/ExportOptions';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ExportOptions', () => {
  it('accepts branch: SegmentedJsonExportOptions', () => {
    const value = {
      includeSpeakers: true,
      includeTimestamps: true,
      format: 'segmented_json',
      segmentOnSilenceLongerThanS: 1,
      maxSegmentDurationS: 1,
      maxSegmentChars: 1,
    } as never;
    expect(() =>
      exportOptionsResponse.parseOrThrow(exportOptionsRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: DocxExportOptions', () => {
    const value = {
      includeSpeakers: true,
      includeTimestamps: true,
      format: 'docx',
      segmentOnSilenceLongerThanS: 1,
      maxSegmentDurationS: 1,
      maxSegmentChars: 1,
    } as never;
    expect(() =>
      exportOptionsResponse.parseOrThrow(exportOptionsRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: PdfExportOptions', () => {
    const value = {
      includeSpeakers: true,
      includeTimestamps: true,
      format: 'pdf',
      segmentOnSilenceLongerThanS: 1,
      maxSegmentDurationS: 1,
      maxSegmentChars: 1,
    } as never;
    expect(() =>
      exportOptionsResponse.parseOrThrow(exportOptionsRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: TxtExportOptions', () => {
    const value = {
      maxCharactersPerLine: 1,
      includeSpeakers: true,
      includeTimestamps: true,
      format: 'txt',
      segmentOnSilenceLongerThanS: 1,
      maxSegmentDurationS: 1,
      maxSegmentChars: 1,
    } as never;
    expect(() =>
      exportOptionsResponse.parseOrThrow(exportOptionsRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: HtmlExportOptions', () => {
    const value = {
      includeSpeakers: true,
      includeTimestamps: true,
      format: 'html',
      segmentOnSilenceLongerThanS: 1,
      maxSegmentDurationS: 1,
      maxSegmentChars: 1,
    } as never;
    expect(() =>
      exportOptionsResponse.parseOrThrow(exportOptionsRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
  it('accepts branch: SrtExportOptions', () => {
    const value = {
      maxCharactersPerLine: 1,
      includeSpeakers: true,
      includeTimestamps: true,
      format: 'srt',
      segmentOnSilenceLongerThanS: 1,
      maxSegmentDurationS: 1,
      maxSegmentChars: 1,
    } as never;
    expect(() =>
      exportOptionsResponse.parseOrThrow(exportOptionsRequest.jsonOrThrow(value)),
    ).not.toThrow();
  });
});
