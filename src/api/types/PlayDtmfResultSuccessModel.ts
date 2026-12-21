import * as core from '../../core';
import {
  PlayDtmfResultSuccessModelStatus,
  playDtmfResultSuccessModelStatus,
} from './PlayDtmfResultSuccessModelStatus';

export interface PlayDtmfResultSuccessModel {
  status?: PlayDtmfResultSuccessModelStatus;
  dtmfTones: string;
  reason?: string;
}
/**
 * zurg schema for the PlayDtmfResultSuccessModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const playDtmfResultSuccessModel: core.serialization.Schema<
  any,
  PlayDtmfResultSuccessModel
> = core.serialization.object({
  status: core.serialization.lazy(() => playDtmfResultSuccessModelStatus).optional(),
  dtmfTones: core.serialization.property('dtmf_tones', core.serialization.string()),
  reason: core.serialization.string().optional(),
});
export const playDtmfResultSuccessModelResponse = playDtmfResultSuccessModel;
export const playDtmfResultSuccessModelRequest = playDtmfResultSuccessModel;
