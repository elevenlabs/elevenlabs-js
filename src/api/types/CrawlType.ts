import * as core from '../../core';

export const CrawlType = {
  Discovery: 'discovery',
  Sitemap: 'sitemap',
} as const;

export type CrawlType = (typeof CrawlType)[keyof typeof CrawlType];

export const crawlType: core.serialization.Schema<any, CrawlType> = core.serialization.enum_([
  'discovery',
  'sitemap',
]);
