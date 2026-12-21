import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  projectCreationMetaResponseModelRequest,
  projectCreationMetaResponseModelResponse,
} from '../../api/types/ProjectCreationMetaResponseModel';
import type { ProjectCreationMetaResponseModelStatus } from './ProjectCreationMetaResponseModelStatus';
import type { ProjectCreationMetaType } from './ProjectCreationMetaType';

export const ProjectCreationMetaResponseModel: core.serialization.Schema<
  ProjectCreationMetaResponseModel.Raw,
  ElevenLabs.ProjectCreationMetaResponseModel
> = projectCreationMetaResponseModelResponse;

export declare namespace ProjectCreationMetaResponseModel {
  export interface Raw {
    creation_progress: number;
    status: ProjectCreationMetaResponseModelStatus.Raw;
    type: ProjectCreationMetaType.Raw;
  }
}
