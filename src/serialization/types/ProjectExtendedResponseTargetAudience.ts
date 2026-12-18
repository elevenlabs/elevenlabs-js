import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { projectExtendedResponseTargetAudience } from '../../api/types/ProjectExtendedResponseTargetAudience';

export const ProjectExtendedResponseTargetAudience: core.serialization.Schema<
  ProjectExtendedResponseTargetAudience.Raw,
  ElevenLabs.ProjectExtendedResponseTargetAudience
> = projectExtendedResponseTargetAudience;

export declare namespace ProjectExtendedResponseTargetAudience {
  export type Raw = 'children' | 'young adult' | 'adult' | 'all ages';
}
