import { describe, it, expect } from '@jest/globals';
import {
  listCrawlJobsResponseModel,
  listCrawlJobsResponseModelRequest,
  listCrawlJobsResponseModelResponse,
} from '../../../../src/api/types/ListCrawlJobsResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('ListCrawlJobsResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
      crawlJobs: [
        {
          type: 'discovery',
          seedUrl: 'test-value',
          pattern: 'test-value',
          excludePatterns: ['test-value'],
          maxPages: 1,
          autoDiscover: true,
          status: 'queued',
          pagesIdentified: 1,
          pagesScraped: 1,
          pagesSkipped: 1,
          pagesFailed: 1,
          rootFolderId: 'test-value',
          updatedAt: 1,
          id: 'test-value',
          createdAt: 1,
        },
      ],
      nextCursor: 'test-value',
    } as never;
    const wire = listCrawlJobsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = listCrawlJobsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit nextCursor', () => {
    const value = {
      crawlJobs: [
        {
          type: 'discovery',
          seedUrl: 'test-value',
          pattern: 'test-value',
          excludePatterns: ['test-value'],
          maxPages: 1,
          autoDiscover: true,
          status: 'queued',
          pagesIdentified: 1,
          pagesScraped: 1,
          pagesSkipped: 1,
          pagesFailed: 1,
          rootFolderId: 'test-value',
          updatedAt: 1,
          id: 'test-value',
          createdAt: 1,
        },
      ],
    } as never;
    const wire = listCrawlJobsResponseModelRequest.jsonOrThrow(value);
    const roundTripped = listCrawlJobsResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
});
