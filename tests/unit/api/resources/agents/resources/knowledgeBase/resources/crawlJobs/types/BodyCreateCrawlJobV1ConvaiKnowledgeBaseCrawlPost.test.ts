import { describe, it, expect } from '@jest/globals';
import {
  bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost,
  bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostRequest,
  bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostResponse,
} from '../../../../../../../../../../src/api/resources/agents/resources/knowledgeBase/resources/crawlJobs/types/BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost', () => {
  it('round-trips fully populated', () => {
    const value = {
      url: 'test-value',
      maxDepth: 1,
      maxPages: 1,
      pattern: 'test-value',
      excludePatterns: ['test-value'],
      sitemapUrls: ['test-value'],
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      autoDiscover: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxDepth', () => {
    const value = {
      url: 'test-value',
      maxPages: 1,
      pattern: 'test-value',
      excludePatterns: ['test-value'],
      sitemapUrls: ['test-value'],
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      autoDiscover: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit maxPages', () => {
    const value = {
      url: 'test-value',
      maxDepth: 1,
      pattern: 'test-value',
      excludePatterns: ['test-value'],
      sitemapUrls: ['test-value'],
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      autoDiscover: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pattern', () => {
    const value = {
      url: 'test-value',
      maxDepth: 1,
      maxPages: 1,
      excludePatterns: ['test-value'],
      sitemapUrls: ['test-value'],
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      autoDiscover: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit excludePatterns', () => {
    const value = {
      url: 'test-value',
      maxDepth: 1,
      maxPages: 1,
      pattern: 'test-value',
      sitemapUrls: ['test-value'],
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      autoDiscover: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit sitemapUrls', () => {
    const value = {
      url: 'test-value',
      maxDepth: 1,
      maxPages: 1,
      pattern: 'test-value',
      excludePatterns: ['test-value'],
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      autoDiscover: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit parentFolderId', () => {
    const value = {
      url: 'test-value',
      maxDepth: 1,
      maxPages: 1,
      pattern: 'test-value',
      excludePatterns: ['test-value'],
      sitemapUrls: ['test-value'],
      enableAutoSync: true,
      autoRemove: true,
      autoDiscover: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit enableAutoSync', () => {
    const value = {
      url: 'test-value',
      maxDepth: 1,
      maxPages: 1,
      pattern: 'test-value',
      excludePatterns: ['test-value'],
      sitemapUrls: ['test-value'],
      parentFolderId: 'test-value',
      autoRemove: true,
      autoDiscover: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoRemove', () => {
    const value = {
      url: 'test-value',
      maxDepth: 1,
      maxPages: 1,
      pattern: 'test-value',
      excludePatterns: ['test-value'],
      sitemapUrls: ['test-value'],
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoDiscover: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoDiscover', () => {
    const value = {
      url: 'test-value',
      maxDepth: 1,
      maxPages: 1,
      pattern: 'test-value',
      excludePatterns: ['test-value'],
      sitemapUrls: ['test-value'],
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      minimumFrequencyDays: 1,
    } as never;
    const wire = bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit minimumFrequencyDays', () => {
    const value = {
      url: 'test-value',
      maxDepth: 1,
      maxPages: 1,
      pattern: 'test-value',
      excludePatterns: ['test-value'],
      sitemapUrls: ['test-value'],
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      autoDiscover: true,
    } as never;
    const wire = bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostRequest.jsonOrThrow(value);
    const roundTripped =
      bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string url', () => {
    const value = {
      url: 42,
      maxDepth: 1,
      maxPages: 1,
      pattern: 'test-value',
      excludePatterns: ['test-value'],
      sitemapUrls: ['test-value'],
      parentFolderId: 'test-value',
      enableAutoSync: true,
      autoRemove: true,
      autoDiscover: true,
      minimumFrequencyDays: 1,
    } as unknown;
    expect(() =>
      bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostRequest.jsonOrThrow(value),
    ).toThrow();
  });
});
