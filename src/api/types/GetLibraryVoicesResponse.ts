import * as core from '../../core';
import { LibraryVoiceResponse, libraryVoiceResponse } from './LibraryVoiceResponse';

export interface GetLibraryVoicesResponse {
  /** The list of shared voices */
  voices: LibraryVoiceResponse[];
  /** Whether there are more shared voices in subsequent pages. */
  hasMore: boolean;
  /** The total number of shared voices matching the query. */
  totalCount?: number;
  lastSortId?: string;
}
/**
 * zurg schema for the GetLibraryVoicesResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getLibraryVoicesResponse: core.serialization.Schema<any, GetLibraryVoicesResponse> =
  core.serialization.object({
    voices: core.serialization.list(core.serialization.lazy(() => libraryVoiceResponse)),
    hasMore: core.serialization.property('has_more', core.serialization.boolean()),
    totalCount: core.serialization.property('total_count', core.serialization.number().optional()),
    lastSortId: core.serialization.property('last_sort_id', core.serialization.string().optional()),
  });
export const getLibraryVoicesResponseResponse = getLibraryVoicesResponse;
export const getLibraryVoicesResponseRequest = getLibraryVoicesResponse;
