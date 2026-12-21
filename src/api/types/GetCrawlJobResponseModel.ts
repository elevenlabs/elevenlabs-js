import * as core from '../../core';
import { CrawlType, crawlType } from './CrawlType';
import { CrawlStatus, crawlStatus } from './CrawlStatus';

export interface GetCrawlJobResponseModel {
  type?: CrawlType;
  seedUrl: string;
  pattern?: string;
  /** URLs matching any of these patterns are skipped, even if they match `pattern`. */
  excludePatterns?: string[];
  maxPages: number;
  /** Whether to automatically discover and enqueue additional pages found while crawling. */
  autoDiscover?: boolean;
  status?: CrawlStatus;
  pagesIdentified?: number;
  pagesScraped?: number;
  pagesSkipped?: number;
  pagesFailed?: number;
  rootFolderId: string;
  updatedAt: number;
  id: string;
  createdAt: number;
}
/**
 * zurg schema for the GetCrawlJobResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getCrawlJobResponseModel: core.serialization.Schema<any, GetCrawlJobResponseModel> =
  core.serialization.object({
    type: core.serialization.lazy(() => crawlType).optional(),
    seedUrl: core.serialization.property('seed_url', core.serialization.string()),
    pattern: core.serialization.string().optional(),
    excludePatterns: core.serialization.property(
      'exclude_patterns',
      core.serialization.list(core.serialization.string()).optional(),
    ),
    maxPages: core.serialization.property('max_pages', core.serialization.number()),
    autoDiscover: core.serialization.property(
      'auto_discover',
      core.serialization.boolean().optional(),
    ),
    status: core.serialization.lazy(() => crawlStatus).optional(),
    pagesIdentified: core.serialization.property(
      'pages_identified',
      core.serialization.number().optional(),
    ),
    pagesScraped: core.serialization.property(
      'pages_scraped',
      core.serialization.number().optional(),
    ),
    pagesSkipped: core.serialization.property(
      'pages_skipped',
      core.serialization.number().optional(),
    ),
    pagesFailed: core.serialization.property(
      'pages_failed',
      core.serialization.number().optional(),
    ),
    rootFolderId: core.serialization.property('root_folder_id', core.serialization.string()),
    updatedAt: core.serialization.property('updated_at', core.serialization.number()),
    id: core.serialization.string(),
    createdAt: core.serialization.property('created_at', core.serialization.number()),
  });
export const getCrawlJobResponseModelResponse = getCrawlJobResponseModel;
export const getCrawlJobResponseModelRequest = getCrawlJobResponseModel;
