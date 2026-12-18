import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { projectExtendedResponseAccessLevel } from '../../api/types/ProjectExtendedResponseAccessLevel';

export const ProjectExtendedResponseAccessLevel: core.serialization.Schema<
  ProjectExtendedResponseAccessLevel.Raw,
  ElevenLabs.ProjectExtendedResponseAccessLevel
> = projectExtendedResponseAccessLevel;

export declare namespace ProjectExtendedResponseAccessLevel {
  export type Raw = 'admin' | 'editor' | 'commenter' | 'viewer';
}
