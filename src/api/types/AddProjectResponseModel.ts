import * as core from '../../core';
import { ProjectResponse, projectResponse } from './ProjectResponse';

export interface AddProjectResponseModel {
  project: ProjectResponse;
}
/**
 * zurg schema for the AddProjectResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const addProjectResponseModel: core.serialization.Schema<any, AddProjectResponseModel> =
  core.serialization.object({
    project: core.serialization.lazy(() => projectResponse),
  });
export const addProjectResponseModelResponse = addProjectResponseModel;
export const addProjectResponseModelRequest = addProjectResponseModel;
