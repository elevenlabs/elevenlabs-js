import * as core from '../../core';
import { KnowledgeSourceType, knowledgeSourceType } from './KnowledgeSourceType';
import { KnowledgeSourceStatus, knowledgeSourceStatus } from './KnowledgeSourceStatus';
import { IngestFailure, ingestFailure } from './IngestFailure';
import { UnixTimestamp } from './UnixTimestamp';

/**
 * A file or web page the receptionists learn from.
 */
export interface ReceptionKnowledgeSource {
  /** Type of knowledge source. */
  sourceType?: KnowledgeSourceType;
  /** The page or site URL for 'url' sources. */
  sourceUrl?: string;
  /** When the URL was last read, as a Unix timestamp in seconds. */
  lastScrapedAtUnix?: number;
  /** The uploaded file's name for 'file' sources; empty for URLs. */
  originalFilename?: string;
  /** The uploaded file's MIME type; empty for URLs. */
  contentType?: string;
  /** The uploaded file's size in bytes; 0 for URLs. */
  fileSizeBytes?: number;
  /** Processing status for knowledge sources.

- `processing`: the file or site is being read.
- `ready`: done; the results are available.
- `error`: it failed and can be retried.

See `progress` for detail. */
  status?: KnowledgeSourceStatus;
  /** Why processing failed, when status is 'error'. */
  errorMessage?: string;
  /** Machine-readable cause of the failure, when status is 'error'. */
  failureReason?: IngestFailure;
  /** Whether the whole site was crawled rather than the single page at source_url. */
  crawlEntireSite?: boolean;
  /** How many pages were read for 'url' sources. */
  scrapedPagesCount?: number;
  /** A short plain-text preview of the content. */
  contentPreview?: string;
  /** When processing started, as a Unix timestamp in seconds. */
  processingStartedAtUnix?: number;
  /** The knowledge source's ID. */
  id: string;
  /** Unix timestamp (seconds since epoch) */
  createdAtUnix?: UnixTimestamp;
  /** Unix timestamp (seconds since epoch) */
  updatedAtUnix?: UnixTimestamp;
}
/**
 * zurg schema for the ReceptionKnowledgeSource model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionKnowledgeSource: core.serialization.Schema<any, ReceptionKnowledgeSource> =
  core.serialization.object({
    sourceType: core.serialization.property(
      'source_type',
      core.serialization.lazy(() => knowledgeSourceType).optional(),
    ),
    sourceUrl: core.serialization.property('source_url', core.serialization.string().optional()),
    lastScrapedAtUnix: core.serialization.property(
      'last_scraped_at_unix',
      core.serialization.number().optional(),
    ),
    originalFilename: core.serialization.property(
      'original_filename',
      core.serialization.string().optional(),
    ),
    contentType: core.serialization.property(
      'content_type',
      core.serialization.string().optional(),
    ),
    fileSizeBytes: core.serialization.property(
      'file_size_bytes',
      core.serialization.number().optional(),
    ),
    status: core.serialization.lazy(() => knowledgeSourceStatus).optional(),
    errorMessage: core.serialization.property(
      'error_message',
      core.serialization.string().optional(),
    ),
    failureReason: core.serialization.property(
      'failure_reason',
      core.serialization.lazy(() => ingestFailure).optional(),
    ),
    crawlEntireSite: core.serialization.property(
      'crawl_entire_site',
      core.serialization.boolean().optional(),
    ),
    scrapedPagesCount: core.serialization.property(
      'scraped_pages_count',
      core.serialization.number().optional(),
    ),
    contentPreview: core.serialization.property(
      'content_preview',
      core.serialization.string().optional(),
    ),
    processingStartedAtUnix: core.serialization.property(
      'processing_started_at_unix',
      core.serialization.number().optional(),
    ),
    id: core.serialization.string(),
    createdAtUnix: core.serialization.property(
      'created_at_unix',
      core.serialization.number().optional(),
    ),
    updatedAtUnix: core.serialization.property(
      'updated_at_unix',
      core.serialization.number().optional(),
    ),
  });
export const receptionKnowledgeSourceResponse = receptionKnowledgeSource;
export const receptionKnowledgeSourceRequest = receptionKnowledgeSource;
