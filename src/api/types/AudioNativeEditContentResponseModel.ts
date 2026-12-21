import * as core from '../../core';

export interface AudioNativeEditContentResponseModel {
  /** The ID of the project. */
  projectId: string;
  /** Whether the project is currently being converted. */
  converting: boolean;
  /** Whether the project is currently being published. */
  publishing: boolean;
  /** The HTML snippet to embed the Audio Native player. */
  htmlSnippet: string;
}
/**
 * zurg schema for the AudioNativeEditContentResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioNativeEditContentResponseModel: core.serialization.Schema<
  any,
  AudioNativeEditContentResponseModel
> = core.serialization.object({
  projectId: core.serialization.property('project_id', core.serialization.string()),
  converting: core.serialization.boolean(),
  publishing: core.serialization.boolean(),
  htmlSnippet: core.serialization.property('html_snippet', core.serialization.string()),
});
export const audioNativeEditContentResponseModelResponse = audioNativeEditContentResponseModel;
export const audioNativeEditContentResponseModelRequest = audioNativeEditContentResponseModel;
