import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import { createProjectsRequestFiction } from '../../../../../../api/resources/studio/resources/projects/types/CreateProjectsRequestFiction';

export const CreateProjectsRequestFiction: core.serialization.Schema<
  CreateProjectsRequestFiction.Raw,
  ElevenLabs.studio.projects.CreateProjectsRequestFiction
> = createProjectsRequestFiction;

export declare namespace CreateProjectsRequestFiction {
  export type Raw = 'fiction' | 'non-fiction';
}
