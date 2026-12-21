import * as core from '../../core';
import { TemplateRunResponse, templateRunResponse } from './TemplateRunResponse';

/**
 * One page of the caller's public-API template runs, newest first.
 */
export interface TemplateRunListResponse {
  /** The runs on this page, newest first. Each item has the same shape as `GET /v1/flows/templates/{template_id}/runs/{run_id}`. */
  runs: TemplateRunResponse[];
  /** Pass as `cursor` to fetch the next page. `null` when there is no further page. */
  nextCursor?: string;
  /** Whether more runs exist beyond this page. */
  hasMore?: boolean;
}
/**
 * zurg schema for the TemplateRunListResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const templateRunListResponse: core.serialization.Schema<any, TemplateRunListResponse> =
  core.serialization.object({
    runs: core.serialization.list(core.serialization.lazy(() => templateRunResponse)),
    nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
    hasMore: core.serialization.property('has_more', core.serialization.boolean().optional()),
  });
export const templateRunListResponseResponse = templateRunListResponse;
export const templateRunListResponseRequest = templateRunListResponse;
