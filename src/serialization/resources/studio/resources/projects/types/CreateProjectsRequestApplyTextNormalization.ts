import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { createProjectsRequestApplyTextNormalization } from '../../../../../../api/resources/studio/resources/projects/types/CreateProjectsRequestApplyTextNormalization';

export const CreateProjectsRequestApplyTextNormalization: core.serialization.Schema<
  CreateProjectsRequestApplyTextNormalization.Raw,
  ElevenLabs.studio.projects.CreateProjectsRequestApplyTextNormalization
> = createProjectsRequestApplyTextNormalization;

export declare namespace CreateProjectsRequestApplyTextNormalization {
  export type Raw = 'auto' | 'on' | 'off' | 'apply_english';
}
