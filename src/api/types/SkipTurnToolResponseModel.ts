import * as core from '../../core';
import {
  SkipTurnToolResponseModelStatus,
  skipTurnToolResponseModelStatus,
} from './SkipTurnToolResponseModelStatus';

export interface SkipTurnToolResponseModel {
  status?: SkipTurnToolResponseModelStatus;
  reason?: string;
}
/**
 * zurg schema for the SkipTurnToolResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const skipTurnToolResponseModel: core.serialization.Schema<any, SkipTurnToolResponseModel> =
  core.serialization.object({
    status: core.serialization.lazy(() => skipTurnToolResponseModelStatus).optional(),
    reason: core.serialization.string().optional(),
  });
export const skipTurnToolResponseModelResponse = skipTurnToolResponseModel;
export const skipTurnToolResponseModelRequest = skipTurnToolResponseModel;
