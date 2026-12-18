import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { projectResponseTargetAudience } from '../../api/types/ProjectResponseTargetAudience';

export const ProjectResponseTargetAudience: core.serialization.Schema<
  ProjectResponseTargetAudience.Raw,
  ElevenLabs.ProjectResponseTargetAudience
> = projectResponseTargetAudience;

export declare namespace ProjectResponseTargetAudience {
  export type Raw = 'children' | 'young adult' | 'adult' | 'all ages';
}
