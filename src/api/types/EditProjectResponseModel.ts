import * as core from '../../core';
import { ProjectResponse, projectResponse } from './ProjectResponse';

export interface EditProjectResponseModel {
  project: ProjectResponse;
}
/**
 * zurg schema for the EditProjectResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const editProjectResponseModel: core.serialization.Schema<any, EditProjectResponseModel> =
  core.serialization.object({
    project: core.serialization.lazy(() => projectResponse),
  });
export const editProjectResponseModelResponse = editProjectResponseModel;
export const editProjectResponseModelRequest = editProjectResponseModel;
