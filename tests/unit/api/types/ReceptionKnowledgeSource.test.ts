import { describe, it, expect } from '@jest/globals';
import {
  receptionKnowledgeSource,
  receptionKnowledgeSourceRequest,
  receptionKnowledgeSourceResponse,
} from '../../../../src/api/types/ReceptionKnowledgeSource';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ReceptionKnowledgeSource', () => {
  it('round-trips fully populated', () => {
    const value = {
      sourceType: 'file',
      sourceUrl: 'test-value',
      lastScrapedAtUnix: 1,
      originalFilename: 'test-value',
      contentType: 'test-value',
      fileSizeBytes: 1,
      status: 'processing',
      errorMessage: 'test-value',
      failureReason: 'blocked_url',
      crawlEntireSite: true,
      scrapedPagesCount: 1,
      contentPreview: 'test-value',
      processingStartedAtUnix: 1,
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = receptionKnowledgeSourceRequest.jsonOrThrow(value);
    const roundTripped = receptionKnowledgeSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceType', () => {
    const value = {
      sourceUrl: 'test-value',
      lastScrapedAtUnix: 1,
      originalFilename: 'test-value',
      contentType: 'test-value',
      fileSizeBytes: 1,
      status: 'processing',
      errorMessage: 'test-value',
      failureReason: 'blocked_url',
      crawlEntireSite: true,
      scrapedPagesCount: 1,
      contentPreview: 'test-value',
      processingStartedAtUnix: 1,
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = receptionKnowledgeSourceRequest.jsonOrThrow(value);
    const roundTripped = receptionKnowledgeSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sourceUrl', () => {
    const value = {
      sourceType: 'file',
      lastScrapedAtUnix: 1,
      originalFilename: 'test-value',
      contentType: 'test-value',
      fileSizeBytes: 1,
      status: 'processing',
      errorMessage: 'test-value',
      failureReason: 'blocked_url',
      crawlEntireSite: true,
      scrapedPagesCount: 1,
      contentPreview: 'test-value',
      processingStartedAtUnix: 1,
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = receptionKnowledgeSourceRequest.jsonOrThrow(value);
    const roundTripped = receptionKnowledgeSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit lastScrapedAtUnix', () => {
    const value = {
      sourceType: 'file',
      sourceUrl: 'test-value',
      originalFilename: 'test-value',
      contentType: 'test-value',
      fileSizeBytes: 1,
      status: 'processing',
      errorMessage: 'test-value',
      failureReason: 'blocked_url',
      crawlEntireSite: true,
      scrapedPagesCount: 1,
      contentPreview: 'test-value',
      processingStartedAtUnix: 1,
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = receptionKnowledgeSourceRequest.jsonOrThrow(value);
    const roundTripped = receptionKnowledgeSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit originalFilename', () => {
    const value = {
      sourceType: 'file',
      sourceUrl: 'test-value',
      lastScrapedAtUnix: 1,
      contentType: 'test-value',
      fileSizeBytes: 1,
      status: 'processing',
      errorMessage: 'test-value',
      failureReason: 'blocked_url',
      crawlEntireSite: true,
      scrapedPagesCount: 1,
      contentPreview: 'test-value',
      processingStartedAtUnix: 1,
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = receptionKnowledgeSourceRequest.jsonOrThrow(value);
    const roundTripped = receptionKnowledgeSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit contentType', () => {
    const value = {
      sourceType: 'file',
      sourceUrl: 'test-value',
      lastScrapedAtUnix: 1,
      originalFilename: 'test-value',
      fileSizeBytes: 1,
      status: 'processing',
      errorMessage: 'test-value',
      failureReason: 'blocked_url',
      crawlEntireSite: true,
      scrapedPagesCount: 1,
      contentPreview: 'test-value',
      processingStartedAtUnix: 1,
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = receptionKnowledgeSourceRequest.jsonOrThrow(value);
    const roundTripped = receptionKnowledgeSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit fileSizeBytes', () => {
    const value = {
      sourceType: 'file',
      sourceUrl: 'test-value',
      lastScrapedAtUnix: 1,
      originalFilename: 'test-value',
      contentType: 'test-value',
      status: 'processing',
      errorMessage: 'test-value',
      failureReason: 'blocked_url',
      crawlEntireSite: true,
      scrapedPagesCount: 1,
      contentPreview: 'test-value',
      processingStartedAtUnix: 1,
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = receptionKnowledgeSourceRequest.jsonOrThrow(value);
    const roundTripped = receptionKnowledgeSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = {
      sourceType: 'file',
      sourceUrl: 'test-value',
      lastScrapedAtUnix: 1,
      originalFilename: 'test-value',
      contentType: 'test-value',
      fileSizeBytes: 1,
      errorMessage: 'test-value',
      failureReason: 'blocked_url',
      crawlEntireSite: true,
      scrapedPagesCount: 1,
      contentPreview: 'test-value',
      processingStartedAtUnix: 1,
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = receptionKnowledgeSourceRequest.jsonOrThrow(value);
    const roundTripped = receptionKnowledgeSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit errorMessage', () => {
    const value = {
      sourceType: 'file',
      sourceUrl: 'test-value',
      lastScrapedAtUnix: 1,
      originalFilename: 'test-value',
      contentType: 'test-value',
      fileSizeBytes: 1,
      status: 'processing',
      failureReason: 'blocked_url',
      crawlEntireSite: true,
      scrapedPagesCount: 1,
      contentPreview: 'test-value',
      processingStartedAtUnix: 1,
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = receptionKnowledgeSourceRequest.jsonOrThrow(value);
    const roundTripped = receptionKnowledgeSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit failureReason', () => {
    const value = {
      sourceType: 'file',
      sourceUrl: 'test-value',
      lastScrapedAtUnix: 1,
      originalFilename: 'test-value',
      contentType: 'test-value',
      fileSizeBytes: 1,
      status: 'processing',
      errorMessage: 'test-value',
      crawlEntireSite: true,
      scrapedPagesCount: 1,
      contentPreview: 'test-value',
      processingStartedAtUnix: 1,
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = receptionKnowledgeSourceRequest.jsonOrThrow(value);
    const roundTripped = receptionKnowledgeSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit crawlEntireSite', () => {
    const value = {
      sourceType: 'file',
      sourceUrl: 'test-value',
      lastScrapedAtUnix: 1,
      originalFilename: 'test-value',
      contentType: 'test-value',
      fileSizeBytes: 1,
      status: 'processing',
      errorMessage: 'test-value',
      failureReason: 'blocked_url',
      scrapedPagesCount: 1,
      contentPreview: 'test-value',
      processingStartedAtUnix: 1,
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = receptionKnowledgeSourceRequest.jsonOrThrow(value);
    const roundTripped = receptionKnowledgeSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit scrapedPagesCount', () => {
    const value = {
      sourceType: 'file',
      sourceUrl: 'test-value',
      lastScrapedAtUnix: 1,
      originalFilename: 'test-value',
      contentType: 'test-value',
      fileSizeBytes: 1,
      status: 'processing',
      errorMessage: 'test-value',
      failureReason: 'blocked_url',
      crawlEntireSite: true,
      contentPreview: 'test-value',
      processingStartedAtUnix: 1,
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = receptionKnowledgeSourceRequest.jsonOrThrow(value);
    const roundTripped = receptionKnowledgeSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit contentPreview', () => {
    const value = {
      sourceType: 'file',
      sourceUrl: 'test-value',
      lastScrapedAtUnix: 1,
      originalFilename: 'test-value',
      contentType: 'test-value',
      fileSizeBytes: 1,
      status: 'processing',
      errorMessage: 'test-value',
      failureReason: 'blocked_url',
      crawlEntireSite: true,
      scrapedPagesCount: 1,
      processingStartedAtUnix: 1,
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = receptionKnowledgeSourceRequest.jsonOrThrow(value);
    const roundTripped = receptionKnowledgeSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit processingStartedAtUnix', () => {
    const value = {
      sourceType: 'file',
      sourceUrl: 'test-value',
      lastScrapedAtUnix: 1,
      originalFilename: 'test-value',
      contentType: 'test-value',
      fileSizeBytes: 1,
      status: 'processing',
      errorMessage: 'test-value',
      failureReason: 'blocked_url',
      crawlEntireSite: true,
      scrapedPagesCount: 1,
      contentPreview: 'test-value',
      id: 'test-value',
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as never;
    const wire = receptionKnowledgeSourceRequest.jsonOrThrow(value);
    const roundTripped = receptionKnowledgeSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit createdAtUnix', () => {
    const value = {
      sourceType: 'file',
      sourceUrl: 'test-value',
      lastScrapedAtUnix: 1,
      originalFilename: 'test-value',
      contentType: 'test-value',
      fileSizeBytes: 1,
      status: 'processing',
      errorMessage: 'test-value',
      failureReason: 'blocked_url',
      crawlEntireSite: true,
      scrapedPagesCount: 1,
      contentPreview: 'test-value',
      processingStartedAtUnix: 1,
      id: 'test-value',
      updatedAtUnix: 1,
    } as never;
    const wire = receptionKnowledgeSourceRequest.jsonOrThrow(value);
    const roundTripped = receptionKnowledgeSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit updatedAtUnix', () => {
    const value = {
      sourceType: 'file',
      sourceUrl: 'test-value',
      lastScrapedAtUnix: 1,
      originalFilename: 'test-value',
      contentType: 'test-value',
      fileSizeBytes: 1,
      status: 'processing',
      errorMessage: 'test-value',
      failureReason: 'blocked_url',
      crawlEntireSite: true,
      scrapedPagesCount: 1,
      contentPreview: 'test-value',
      processingStartedAtUnix: 1,
      id: 'test-value',
      createdAtUnix: 1,
    } as never;
    const wire = receptionKnowledgeSourceRequest.jsonOrThrow(value);
    const roundTripped = receptionKnowledgeSourceResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string id', () => {
    const value = {
      sourceType: 'file',
      sourceUrl: 'test-value',
      lastScrapedAtUnix: 1,
      originalFilename: 'test-value',
      contentType: 'test-value',
      fileSizeBytes: 1,
      status: 'processing',
      errorMessage: 'test-value',
      failureReason: 'blocked_url',
      crawlEntireSite: true,
      scrapedPagesCount: 1,
      contentPreview: 'test-value',
      processingStartedAtUnix: 1,
      id: 42,
      createdAtUnix: 1,
      updatedAtUnix: 1,
    } as unknown;
    expect(() => receptionKnowledgeSourceRequest.jsonOrThrow(value)).toThrow();
  });
});
