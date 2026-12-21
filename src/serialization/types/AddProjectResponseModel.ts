import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  addProjectResponseModelRequest,
  addProjectResponseModelResponse,
} from '../../api/types/AddProjectResponseModel';
import type { ProjectResponse } from './ProjectResponse';

export const AddProjectResponseModel: core.serialization.Schema<
  AddProjectResponseModel.Raw,
  ElevenLabs.AddProjectResponseModel
> = addProjectResponseModelResponse;

export declare namespace AddProjectResponseModel {
  export interface Raw {
    project: ProjectResponse.Raw;
  }
}
