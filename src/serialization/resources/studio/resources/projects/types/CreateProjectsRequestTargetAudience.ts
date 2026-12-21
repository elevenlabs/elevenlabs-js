import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { createProjectsRequestTargetAudience } from '../../../../../../api/resources/studio/resources/projects/types/CreateProjectsRequestTargetAudience';

export const CreateProjectsRequestTargetAudience: core.serialization.Schema<
  CreateProjectsRequestTargetAudience.Raw,
  ElevenLabs.studio.projects.CreateProjectsRequestTargetAudience
> = createProjectsRequestTargetAudience;

export declare namespace CreateProjectsRequestTargetAudience {
  export type Raw = 'children' | 'young adult' | 'adult' | 'all ages';
}
