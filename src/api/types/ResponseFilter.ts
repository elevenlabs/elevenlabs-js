import * as core from '../../core';
import { ResponseFilterMode, responseFilterMode } from './ResponseFilterMode';
import { ResponseFilterContentType, responseFilterContentType } from './ResponseFilterContentType';

/**
 * Configuration for filtering tool responses before they are visible to the agent.
 */
export interface ResponseFilter {
  /** Controls how tool responses are filtered before being visible to the agent. */
  mode?: ResponseFilterMode;
  /** Dot notation paths to include when mode is 'allow' (e.g., ['ticket.id', 'ticket.status']). */
  filters?: string[];
  /** Content type for response filtering. Only 'application/json' responses are filtered. */
  contentType?: ResponseFilterContentType;
}
/**
 * zurg schema for the ResponseFilter model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const responseFilter: core.serialization.Schema<any, ResponseFilter> =
  core.serialization.object({
    mode: core.serialization.lazy(() => responseFilterMode).optional(),
    filters: core.serialization.list(core.serialization.string()).optional(),
    contentType: core.serialization.property(
      'content_type',
      core.serialization.lazy(() => responseFilterContentType).optional(),
    ),
  });
export const responseFilterResponse = responseFilter;
export const responseFilterRequest = responseFilter;
