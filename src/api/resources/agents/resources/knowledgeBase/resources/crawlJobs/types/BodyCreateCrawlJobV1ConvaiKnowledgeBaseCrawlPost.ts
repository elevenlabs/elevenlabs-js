import * as core from '../../../../../../../../core';

export interface BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost {
  /** URL to a page of documentation that the agent will have access to in order to interact with users. */
  url: string;
  /** Deprecated - this field is a no-op and will be removed in a future version. */
  maxDepth?: number;
  /** Maximum number of pages to crawl (1-10,000), defaults to 1000. */
  maxPages?: number;
  /** If set, only URLs that match this pattern are included. */
  pattern?: string;
  /** If set, URLs that match any of these patterns are skipped, even if they match `pattern`. */
  excludePatterns?: string[];
  /** List of URLs to crawl from sitemap (optional, overrides automatic URL discovery). */
  sitemapUrls?: string[];
  /** If set, the created document or folder will be placed inside the given folder. */
  parentFolderId?: string;
  /** Whether to enable auto-sync for this URL document. */
  enableAutoSync?: boolean;
  /** Whether to automatically remove the document if the URL becomes unavailable. Only applicable when auto-sync is enabled. */
  autoRemove?: boolean;
  /** Automatically discover and add new pages during auto-sync: pages linked from already-crawled pages for website crawls, or new sitemap entries matching `pattern` and `exclude_patterns` for sitemap crawls. Requires enable_auto_sync=true. */
  autoDiscover?: boolean;
  /** Minimum frequency (in days) at which the underlying eligible documents are refreshed. The actual interval may be shorter, never longer. Defaults to 7, tightened to the parent folder's frequency if that is stricter. Only applicable when auto-sync is enabled. */
  minimumFrequencyDays?: number;
}
/**
 * zurg schema for the BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost: core.serialization.Schema<
  any,
  BodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost
> = core.serialization.object({
  url: core.serialization.string(),
  maxDepth: core.serialization.property('max_depth', core.serialization.number().optional()),
  maxPages: core.serialization.property('max_pages', core.serialization.number().optional()),
  pattern: core.serialization.string().optional(),
  excludePatterns: core.serialization.property(
    'exclude_patterns',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  sitemapUrls: core.serialization.property(
    'sitemap_urls',
    core.serialization.list(core.serialization.string()).optional(),
  ),
  parentFolderId: core.serialization.property(
    'parent_folder_id',
    core.serialization.string().optional(),
  ),
  enableAutoSync: core.serialization.property(
    'enable_auto_sync',
    core.serialization.boolean().optional(),
  ),
  autoRemove: core.serialization.property('auto_remove', core.serialization.boolean().optional()),
  autoDiscover: core.serialization.property(
    'auto_discover',
    core.serialization.boolean().optional(),
  ),
  minimumFrequencyDays: core.serialization.property(
    'minimum_frequency_days',
    core.serialization.number().optional(),
  ),
});
export const bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostResponse =
  bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost;
export const bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPostRequest =
  bodyCreateCrawlJobV1ConvaiKnowledgeBaseCrawlPost;
