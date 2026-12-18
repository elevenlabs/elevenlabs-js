import * as core from '../../core';
import {
  AudioNativeProjectSettingsResponseModelStatus,
  audioNativeProjectSettingsResponseModelStatus,
} from './AudioNativeProjectSettingsResponseModelStatus';

export interface AudioNativeProjectSettingsResponseModel {
  /** The title of the project. */
  title: string;
  /** The image of the project. */
  image: string;
  /** The author of the project. */
  author: string;
  /** Whether the project is small. */
  small: boolean;
  /** The text color of the project. */
  textColor: string;
  /** The background color of the project. */
  backgroundColor: string;
  /** The sessionization of the project. Specifies for how many minutes to persist the session across page reloads. */
  sessionization: number;
  /** The path of the audio file. */
  audioPath?: string;
  /** The URL of the audio file. */
  audioUrl?: string;
  /** Current state of the project */
  status?: AudioNativeProjectSettingsResponseModelStatus;
}
/**
 * zurg schema for the AudioNativeProjectSettingsResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioNativeProjectSettingsResponseModel: core.serialization.Schema<
  any,
  AudioNativeProjectSettingsResponseModel
> = core.serialization.object({
  title: core.serialization.string(),
  image: core.serialization.string(),
  author: core.serialization.string(),
  small: core.serialization.boolean(),
  textColor: core.serialization.property('text_color', core.serialization.string()),
  backgroundColor: core.serialization.property('background_color', core.serialization.string()),
  sessionization: core.serialization.number(),
  audioPath: core.serialization.property('audio_path', core.serialization.string().optional()),
  audioUrl: core.serialization.property('audio_url', core.serialization.string().optional()),
  status: core.serialization.lazy(() => audioNativeProjectSettingsResponseModelStatus).optional(),
});
export const audioNativeProjectSettingsResponseModelResponse =
  audioNativeProjectSettingsResponseModel;
export const audioNativeProjectSettingsResponseModelRequest =
  audioNativeProjectSettingsResponseModel;
