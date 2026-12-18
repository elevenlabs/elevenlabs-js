import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { projectCreationMetaResponseModelStatus } from '../../api/types/ProjectCreationMetaResponseModelStatus';

export const ProjectCreationMetaResponseModelStatus: core.serialization.Schema<
  ProjectCreationMetaResponseModelStatus.Raw,
  ElevenLabs.ProjectCreationMetaResponseModelStatus
> = projectCreationMetaResponseModelStatus;

export declare namespace ProjectCreationMetaResponseModelStatus {
  export type Raw = 'draft' | 'pending' | 'creating' | 'finished' | 'failed';
}
