import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { projectResponseFiction } from '../../api/types/ProjectResponseFiction';

export const ProjectResponseFiction: core.serialization.Schema<
  ProjectResponseFiction.Raw,
  ElevenLabs.ProjectResponseFiction
> = projectResponseFiction;

export declare namespace ProjectResponseFiction {
  export type Raw = 'fiction' | 'non-fiction';
}
