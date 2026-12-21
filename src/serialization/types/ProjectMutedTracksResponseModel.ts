import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  projectMutedTracksResponseModelRequest,
  projectMutedTracksResponseModelResponse,
} from '../../api/types/ProjectMutedTracksResponseModel';

export const ProjectMutedTracksResponseModel: core.serialization.Schema<
  ProjectMutedTracksResponseModel.Raw,
  ElevenLabs.ProjectMutedTracksResponseModel
> = projectMutedTracksResponseModelResponse;

export declare namespace ProjectMutedTracksResponseModel {
  export interface Raw {
    chapter_ids: string[];
  }
}
