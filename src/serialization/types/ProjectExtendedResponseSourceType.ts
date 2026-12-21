import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { projectExtendedResponseSourceType } from '../../api/types/ProjectExtendedResponseSourceType';

export const ProjectExtendedResponseSourceType: core.serialization.Schema<
  ProjectExtendedResponseSourceType.Raw,
  ElevenLabs.ProjectExtendedResponseSourceType
> = projectExtendedResponseSourceType;

export declare namespace ProjectExtendedResponseSourceType {
  export type Raw = 'blank' | 'book' | 'article' | 'genfm' | 'video' | 'screenplay';
}
