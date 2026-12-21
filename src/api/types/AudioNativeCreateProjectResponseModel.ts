import * as core from '../../core';

export interface AudioNativeCreateProjectResponseModel {
  /** The ID of the created Audio Native project. */
  projectId: string;
  /** Whether the project is currently being converted. */
  converting: boolean;
  /** The HTML snippet to embed the Audio Native player. */
  htmlSnippet: string;
}
/**
 * zurg schema for the AudioNativeCreateProjectResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const audioNativeCreateProjectResponseModel: core.serialization.Schema<
  any,
  AudioNativeCreateProjectResponseModel
> = core.serialization.object({
  projectId: core.serialization.property('project_id', core.serialization.string()),
  converting: core.serialization.boolean(),
  htmlSnippet: core.serialization.property('html_snippet', core.serialization.string()),
});
export const audioNativeCreateProjectResponseModelResponse = audioNativeCreateProjectResponseModel;
export const audioNativeCreateProjectResponseModelRequest = audioNativeCreateProjectResponseModel;
