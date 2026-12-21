import * as core from '../../core';
import { ProjectResponse, projectResponse } from './ProjectResponse';

export interface GetProjectsResponse {
  /** A list of projects with their metadata. */
  projects: ProjectResponse[];
}
/**
 * zurg schema for the GetProjectsResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const getProjectsResponse: core.serialization.Schema<any, GetProjectsResponse> =
  core.serialization.object({
    projects: core.serialization.list(core.serialization.lazy(() => projectResponse)),
  });
export const getProjectsResponseResponse = getProjectsResponse;
export const getProjectsResponseRequest = getProjectsResponse;
