import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  getProjectsResponseRequest,
  getProjectsResponseResponse,
} from '../../api/types/GetProjectsResponse';
import type { ProjectResponse } from './ProjectResponse';

export const GetProjectsResponse: core.serialization.Schema<
  GetProjectsResponse.Raw,
  ElevenLabs.GetProjectsResponse
> = getProjectsResponseResponse;

export declare namespace GetProjectsResponse {
  export interface Raw {
    projects: ProjectResponse.Raw[];
  }
}
