import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { createProjectsRequestSourceType } from '../../../../../../api/resources/studio/resources/projects/types/CreateProjectsRequestSourceType';

export const CreateProjectsRequestSourceType: core.serialization.Schema<
  CreateProjectsRequestSourceType.Raw,
  ElevenLabs.studio.projects.CreateProjectsRequestSourceType
> = createProjectsRequestSourceType;

export declare namespace CreateProjectsRequestSourceType {
  export type Raw = 'blank' | 'book' | 'article' | 'genfm' | 'video' | 'screenplay';
}
