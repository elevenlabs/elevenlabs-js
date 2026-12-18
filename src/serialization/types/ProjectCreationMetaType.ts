import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { projectCreationMetaType } from '../../api/types/ProjectCreationMetaType';

export const ProjectCreationMetaType: core.serialization.Schema<
  ProjectCreationMetaType.Raw,
  ElevenLabs.ProjectCreationMetaType
> = projectCreationMetaType;

export declare namespace ProjectCreationMetaType {
  export type Raw =
    | 'blank'
    | 'generate_podcast'
    | 'auto_assign_voices'
    | 'dub_video'
    | 'import_speech';
}
