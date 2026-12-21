import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  editProjectResponseModelRequest,
  editProjectResponseModelResponse,
} from '../../api/types/EditProjectResponseModel';
import type { ProjectResponse } from './ProjectResponse';

export const EditProjectResponseModel: core.serialization.Schema<
  EditProjectResponseModel.Raw,
  ElevenLabs.EditProjectResponseModel
> = editProjectResponseModelResponse;

export declare namespace EditProjectResponseModel {
  export interface Raw {
    project: ProjectResponse.Raw;
  }
}
