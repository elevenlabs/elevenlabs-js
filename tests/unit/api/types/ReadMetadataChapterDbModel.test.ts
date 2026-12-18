import { describe, it, expect } from '@jest/globals';
import {
  readMetadataChapterDbModel,
  readMetadataChapterDbModelRequest,
  readMetadataChapterDbModelResponse,
} from '../../../../src/api/types/ReadMetadataChapterDbModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReadMetadataChapterDbModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      chapterName: 'test-value',
      wordCount: 1,
      charCount: 1,
      startingCharOffset: 1,
      hasParsedHtml: true,
      hasSummary: true,
      durationSeconds: 1,
      fileNumber: 'test-value',
      isFallbackName: true,
      chapterId: 'test-value',
    } as never;
    const wire = readMetadataChapterDbModelRequest.jsonOrThrow(value);
    const roundTripped = readMetadataChapterDbModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasParsedHtml', () => {
    const value = {
      chapterName: 'test-value',
      wordCount: 1,
      charCount: 1,
      startingCharOffset: 1,
      hasSummary: true,
      durationSeconds: 1,
      fileNumber: 'test-value',
      isFallbackName: true,
      chapterId: 'test-value',
    } as never;
    const wire = readMetadataChapterDbModelRequest.jsonOrThrow(value);
    const roundTripped = readMetadataChapterDbModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit hasSummary', () => {
    const value = {
      chapterName: 'test-value',
      wordCount: 1,
      charCount: 1,
      startingCharOffset: 1,
      hasParsedHtml: true,
      durationSeconds: 1,
      fileNumber: 'test-value',
      isFallbackName: true,
      chapterId: 'test-value',
    } as never;
    const wire = readMetadataChapterDbModelRequest.jsonOrThrow(value);
    const roundTripped = readMetadataChapterDbModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit durationSeconds', () => {
    const value = {
      chapterName: 'test-value',
      wordCount: 1,
      charCount: 1,
      startingCharOffset: 1,
      hasParsedHtml: true,
      hasSummary: true,
      fileNumber: 'test-value',
      isFallbackName: true,
      chapterId: 'test-value',
    } as never;
    const wire = readMetadataChapterDbModelRequest.jsonOrThrow(value);
    const roundTripped = readMetadataChapterDbModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fileNumber', () => {
    const value = {
      chapterName: 'test-value',
      wordCount: 1,
      charCount: 1,
      startingCharOffset: 1,
      hasParsedHtml: true,
      hasSummary: true,
      durationSeconds: 1,
      isFallbackName: true,
      chapterId: 'test-value',
    } as never;
    const wire = readMetadataChapterDbModelRequest.jsonOrThrow(value);
    const roundTripped = readMetadataChapterDbModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit isFallbackName', () => {
    const value = {
      chapterName: 'test-value',
      wordCount: 1,
      charCount: 1,
      startingCharOffset: 1,
      hasParsedHtml: true,
      hasSummary: true,
      durationSeconds: 1,
      fileNumber: 'test-value',
      chapterId: 'test-value',
    } as never;
    const wire = readMetadataChapterDbModelRequest.jsonOrThrow(value);
    const roundTripped = readMetadataChapterDbModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit chapterId', () => {
    const value = {
      chapterName: 'test-value',
      wordCount: 1,
      charCount: 1,
      startingCharOffset: 1,
      hasParsedHtml: true,
      hasSummary: true,
      durationSeconds: 1,
      fileNumber: 'test-value',
      isFallbackName: true,
    } as never;
    const wire = readMetadataChapterDbModelRequest.jsonOrThrow(value);
    const roundTripped = readMetadataChapterDbModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string chapterName', () => {
    const value = {
      chapterName: 42,
      wordCount: 1,
      charCount: 1,
      startingCharOffset: 1,
      hasParsedHtml: true,
      hasSummary: true,
      durationSeconds: 1,
      fileNumber: 'test-value',
      isFallbackName: true,
      chapterId: 'test-value',
    } as unknown;
    expect(() => readMetadataChapterDbModelRequest.jsonOrThrow(value)).toThrow();
  });
});
