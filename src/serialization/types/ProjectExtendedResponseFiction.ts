import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { projectExtendedResponseFiction } from '../../api/types/ProjectExtendedResponseFiction';

export const ProjectExtendedResponseFiction: core.serialization.Schema<
  ProjectExtendedResponseFiction.Raw,
  ElevenLabs.ProjectExtendedResponseFiction
> = projectExtendedResponseFiction;

export declare namespace ProjectExtendedResponseFiction {
  export type Raw = 'fiction' | 'non-fiction';
}
