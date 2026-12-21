import * as core from '../../core';
import { Voice, voice } from './Voice';

export interface GetVoicesV2Response {
  /** The list of voices matching the query. */
  voices: Voice[];
  /** Indicates whether there are more voices available in subsequent pages. Use this flag (and next_page_token) for reliable pagination instead of relying on total_count. */
  hasMore: boolean;
  /** The total count of voices matching the query. This value is a live snapshot that reflects the current state of the database and may change between requests as users create, modify, or delete voices. For reliable pagination, use the has_more flag instead of relying on this value. Only request this field when you actually need the total count (e.g., for display purposes), as calculating it incurs a performance cost. */
  totalCount: number;
  /** Token to retrieve the next page of results. Pass this value to the next request to continue pagination. Null if there are no more results. */
  nextPageToken?: string;
}
/**
 * zurg schema for the GetVoicesV2Response model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getVoicesV2Response: core.serialization.Schema<any, GetVoicesV2Response> =
  core.serialization.object({
    voices: core.serialization.list(core.serialization.lazy(() => voice)),
    hasMore: core.serialization.property('has_more', core.serialization.boolean()),
    totalCount: core.serialization.property('total_count', core.serialization.number()),
    nextPageToken: core.serialization.property(
      'next_page_token',
      core.serialization.string().optional(),
    ),
  });
export const getVoicesV2ResponseResponse = getVoicesV2Response;
export const getVoicesV2ResponseRequest = getVoicesV2Response;
