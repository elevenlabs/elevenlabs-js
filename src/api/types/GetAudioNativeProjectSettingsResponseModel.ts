import * as core from '../../core';
import {
  AudioNativeProjectSettingsResponseModel,
  audioNativeProjectSettingsResponseModel,
} from './AudioNativeProjectSettingsResponseModel';

export interface GetAudioNativeProjectSettingsResponseModel {
  /** Whether the project is enabled. */
  enabled: boolean;
  /** The ID of the latest snapshot of the project. */
  snapshotId?: string;
  /** The settings of the project. */
  settings?: AudioNativeProjectSettingsResponseModel;
}
/**
 * zurg schema for the GetAudioNativeProjectSettingsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getAudioNativeProjectSettingsResponseModel: core.serialization.Schema<
  any,
  GetAudioNativeProjectSettingsResponseModel
> = core.serialization.object({
  enabled: core.serialization.boolean(),
  snapshotId: core.serialization.property('snapshot_id', core.serialization.string().optional()),
  settings: core.serialization.lazy(() => audioNativeProjectSettingsResponseModel).optional(),
});
export const getAudioNativeProjectSettingsResponseModelResponse =
  getAudioNativeProjectSettingsResponseModel;
export const getAudioNativeProjectSettingsResponseModelRequest =
  getAudioNativeProjectSettingsResponseModel;
