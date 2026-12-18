import * as core from '../../core';
import { TemplateSummary, templateSummary } from './TemplateSummary';

/**
 * One page of the templates the caller can run, most recently updated first.
 */
export interface TemplateListResponse {
  /** The templates on this page, most recently updated first. A page can hold fewer than `page_size` templates, or none at all, because templates you cannot run are filtered out after the page is read — keep paging while `has_more` is true. */
  templates: TemplateSummary[];
  /** Pass as `cursor` to fetch the next page. `null` when there is no further page. */
  nextCursor?: string;
  /** Whether more templates exist beyond this page. */
  hasMore?: boolean;
}
/**
 * zurg schema for the TemplateListResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const templateListResponse: core.serialization.Schema<any, TemplateListResponse> =
  core.serialization.object({
    templates: core.serialization.list(core.serialization.lazy(() => templateSummary)),
    nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
    hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
  });
export const templateListResponseResponse = templateListResponse;
export const templateListResponseRequest = templateListResponse;
