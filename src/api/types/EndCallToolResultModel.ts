import * as core from '../../core';
import {
  EndCallToolResultModelStatus,
  endCallToolResultModelStatus,
} from './EndCallToolResultModelStatus';

export interface EndCallToolResultModel {
  status?: EndCallToolResultModelStatus;
  reason?: string;
  message?: string;
}
/**
 * zurg schema for the EndCallToolResultModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const endCallToolResultModel: core.serialization.Schema<any, EndCallToolResultModel> =
  core.serialization.object({
    status: core.serialization.lazy(() => endCallToolResultModelStatus).optional(),
    reason: core.serialization.string().optional(),
    message: core.serialization.string().optional(),
  });
export const endCallToolResultModelResponse = endCallToolResultModel;
export const endCallToolResultModelRequest = endCallToolResultModel;
