import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { projectState } from '../../api/types/ProjectState';

export const ProjectState: core.serialization.Schema<ProjectState.Raw, ElevenLabs.ProjectState> =
  projectState;

export declare namespace ProjectState {
  export type Raw = 'creating' | 'default' | 'converting' | 'in_queue';
}
