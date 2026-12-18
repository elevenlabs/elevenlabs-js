import { describe, it, expect } from '@jest/globals';
import {
  getCrawlJobResponseModel,
  getCrawlJobResponseModelRequest,
  getCrawlJobResponseModelResponse,
} from '../../../../src/api/types/GetCrawlJobResponseModel';

// Round-trip cases assert toEqual (not toStrictEqual): the generated request/response transforms
// always emit every declared key, so an omitted optional comes back as an explicit `undefined`.
// Union-branch cases assert acceptance only. Discriminable unions emit z.discriminatedUnion under
// fernMode and round-trip exactly; every other union stays a flat z.union, which is
// first-match-wins — a later branch can validate against an earlier member and lose that member's
// own fields. Invalid cases assert the request schema rejects a wrong-typed required property.
describe('GetCrawlJobResponseModel', () => {
  it('round-trips fully populated', () => {
    const value = {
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
    } as never;
    const wire = getCrawlJobResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getCrawlJobResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit type', () => {
    const value = {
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
    } as never;
    const wire = getCrawlJobResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getCrawlJobResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pattern', () => {
    const value = {
      type: 'discovery',
      seedUrl: 'test-value',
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
    } as never;
    const wire = getCrawlJobResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getCrawlJobResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit excludePatterns', () => {
    const value = {
      type: 'discovery',
      seedUrl: 'test-value',
      pattern: 'test-value',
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
    } as never;
    const wire = getCrawlJobResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getCrawlJobResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit autoDiscover', () => {
    const value = {
      type: 'discovery',
      seedUrl: 'test-value',
      pattern: 'test-value',
      excludePatterns: ['test-value'],
      maxPages: 1,
      status: 'queued',
      pagesIdentified: 1,
      pagesScraped: 1,
      pagesSkipped: 1,
      pagesFailed: 1,
      rootFolderId: 'test-value',
      updatedAt: 1,
      id: 'test-value',
      createdAt: 1,
    } as never;
    const wire = getCrawlJobResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getCrawlJobResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit status', () => {
    const value = {
      type: 'discovery',
      seedUrl: 'test-value',
      pattern: 'test-value',
      excludePatterns: ['test-value'],
      maxPages: 1,
      autoDiscover: true,
      pagesIdentified: 1,
      pagesScraped: 1,
      pagesSkipped: 1,
      pagesFailed: 1,
      rootFolderId: 'test-value',
      updatedAt: 1,
      id: 'test-value',
      createdAt: 1,
    } as never;
    const wire = getCrawlJobResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getCrawlJobResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pagesIdentified', () => {
    const value = {
      type: 'discovery',
      seedUrl: 'test-value',
      pattern: 'test-value',
      excludePatterns: ['test-value'],
      maxPages: 1,
      autoDiscover: true,
      status: 'queued',
      pagesScraped: 1,
      pagesSkipped: 1,
      pagesFailed: 1,
      rootFolderId: 'test-value',
      updatedAt: 1,
      id: 'test-value',
      createdAt: 1,
    } as never;
    const wire = getCrawlJobResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getCrawlJobResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pagesScraped', () => {
    const value = {
      type: 'discovery',
      seedUrl: 'test-value',
      pattern: 'test-value',
      excludePatterns: ['test-value'],
      maxPages: 1,
      autoDiscover: true,
      status: 'queued',
      pagesIdentified: 1,
      pagesSkipped: 1,
      pagesFailed: 1,
      rootFolderId: 'test-value',
      updatedAt: 1,
      id: 'test-value',
      createdAt: 1,
    } as never;
    const wire = getCrawlJobResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getCrawlJobResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pagesSkipped', () => {
    const value = {
      type: 'discovery',
      seedUrl: 'test-value',
      pattern: 'test-value',
      excludePatterns: ['test-value'],
      maxPages: 1,
      autoDiscover: true,
      status: 'queued',
      pagesIdentified: 1,
      pagesScraped: 1,
      pagesFailed: 1,
      rootFolderId: 'test-value',
      updatedAt: 1,
      id: 'test-value',
      createdAt: 1,
    } as never;
    const wire = getCrawlJobResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getCrawlJobResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('round-trips omit pagesFailed', () => {
    const value = {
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
      rootFolderId: 'test-value',
      updatedAt: 1,
      id: 'test-value',
      createdAt: 1,
    } as never;
    const wire = getCrawlJobResponseModelRequest.jsonOrThrow(value);
    const roundTripped = getCrawlJobResponseModelResponse.parseOrThrow(wire);
    expect(roundTripped).toEqual(value);
  });
  it('rejects a non-string seedUrl', () => {
    const value = {
      type: 'discovery',
      seedUrl: 42,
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
    } as unknown;
    expect(() => getCrawlJobResponseModelRequest.jsonOrThrow(value)).toThrow();
  });
});
