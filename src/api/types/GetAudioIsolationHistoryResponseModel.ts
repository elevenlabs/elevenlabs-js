import * as core from '../../core';
import {
  AudioIsolationHistoryItemResponseModel,
  audioIsolationHistoryItemResponseModel,
} from './AudioIsolationHistoryItemResponseModel';

export interface GetAudioIsolationHistoryResponseModel {
  items: AudioIsolationHistoryItemResponseModel[];
  hasMore: boolean;
}
/**
 * zurg schema for the GetAudioIsolationHistoryResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getAudioIsolationHistoryResponseModel: core.serialization.Schema<
  any,
  GetAudioIsolationHistoryResponseModel
> = core.serialization.object({
  items: core.serialization.list(
    core.serialization.lazy(() => audioIsolationHistoryItemResponseModel),
  ),
  hasMore: core.serialization.property('has_more', core.serialization.boolean()),
});
export const getAudioIsolationHistoryResponseModelResponse = getAudioIsolationHistoryResponseModel;
export const getAudioIsolationHistoryResponseModelRequest = getAudioIsolationHistoryResponseModel;
