import * as core from '../../core';
import { ProjectResponse, projectResponse } from './ProjectResponse';

export interface PodcastProjectResponseModel {
  project: ProjectResponse;
}
/**
 * zurg schema for the PodcastProjectResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const podcastProjectResponseModel: core.serialization.Schema<
  any,
  PodcastProjectResponseModel
> = core.serialization.object({
  project: core.serialization.lazy(() => projectResponse),
});
export const podcastProjectResponseModelResponse = podcastProjectResponseModel;
export const podcastProjectResponseModelRequest = podcastProjectResponseModel;
