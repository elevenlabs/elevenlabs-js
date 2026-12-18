import * as core from '../../core';
import {
  HistoryAlignmentResponseModel,
  historyAlignmentResponseModel,
} from './HistoryAlignmentResponseModel';

export interface HistoryAlignmentsResponseModel {
  alignment: HistoryAlignmentResponseModel;
  normalizedAlignment: HistoryAlignmentResponseModel;
}
/**
 * zurg schema for the HistoryAlignmentsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const historyAlignmentsResponseModel: core.serialization.Schema<
  any,
  HistoryAlignmentsResponseModel
> = core.serialization.object({
  alignment: core.serialization.lazy(() => historyAlignmentResponseModel),
  normalizedAlignment: core.serialization.property(
    'normalized_alignment',
    core.serialization.lazy(() => historyAlignmentResponseModel),
  ),
});
export const historyAlignmentsResponseModelResponse = historyAlignmentsResponseModel;
export const historyAlignmentsResponseModelRequest = historyAlignmentsResponseModel;
