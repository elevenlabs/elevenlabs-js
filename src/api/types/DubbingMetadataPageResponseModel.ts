import * as core from '../../core';
import { DubbingMetadataResponse, dubbingMetadataResponse } from './DubbingMetadataResponse';

export interface DubbingMetadataPageResponseModel {
  dubs: DubbingMetadataResponse[];
  nextCursor?: string;
  hasMore: boolean;
}
/**
 * zurg schema for the DubbingMetadataPageResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const dubbingMetadataPageResponseModel: core.serialization.Schema<
  any,
  DubbingMetadataPageResponseModel
> = core.serialization.object({
  dubs: core.serialization.list(core.serialization.lazy(() => dubbingMetadataResponse)),
  nextCursor: core.serialization.property('next_cursor', core.serialization.string().optional()),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const dubbingMetadataPageResponseModelResponse = dubbingMetadataPageResponseModel;
export const dubbingMetadataPageResponseModelRequest = dubbingMetadataPageResponseModel;
