import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { projectResponseSourceType } from '../../api/types/ProjectResponseSourceType';

export const ProjectResponseSourceType: core.serialization.Schema<
  ProjectResponseSourceType.Raw,
  ElevenLabs.ProjectResponseSourceType
> = projectResponseSourceType;

export declare namespace ProjectResponseSourceType {
  export type Raw = 'blank' | 'book' | 'article' | 'genfm' | 'video' | 'screenplay';
}
