import * as core from '../../core';

export const CrawlStatus = {
  Queued: 'queued',
  Processing: 'processing',
  Succeeded: 'succeeded',
  Failed: 'failed',
  Skipped: 'skipped',
  Cancelled: 'cancelled',
} as const;

export type CrawlStatus = (typeof CrawlStatus)[keyof typeof CrawlStatus];

export const crawlStatus: core.serialization.Schema<any, CrawlStatus> = core.serialization.enum_([
  'queued',
  'processing',
  'succeeded',
  'failed',
  'skipped',
  'cancelled',
]);
