import * as core from '../../core';
import {
  PlayDtmfResultErrorModelStatus,
  playDtmfResultErrorModelStatus,
} from './PlayDtmfResultErrorModelStatus';

export interface PlayDtmfResultErrorModel {
  status?: PlayDtmfResultErrorModelStatus;
  error: string;
  details?: string;
}
/**
 * zurg schema for the PlayDtmfResultErrorModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const playDtmfResultErrorModel: core.serialization.Schema<any, PlayDtmfResultErrorModel> =
  core.serialization.object({
    status: core.serialization.lazy(() => playDtmfResultErrorModelStatus).optional(),
    error: core.serialization.string(),
    details: core.serialization.string().optional(),
  });
export const playDtmfResultErrorModelResponse = playDtmfResultErrorModel;
export const playDtmfResultErrorModelRequest = playDtmfResultErrorModel;
