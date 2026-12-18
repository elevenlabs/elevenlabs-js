import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { projectResponseAccessLevel } from '../../api/types/ProjectResponseAccessLevel';

export const ProjectResponseAccessLevel: core.serialization.Schema<
  ProjectResponseAccessLevel.Raw,
  ElevenLabs.ProjectResponseAccessLevel
> = projectResponseAccessLevel;

export declare namespace ProjectResponseAccessLevel {
  export type Raw = 'admin' | 'editor' | 'commenter' | 'viewer';
}
