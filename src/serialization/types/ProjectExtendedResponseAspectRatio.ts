import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { projectExtendedResponseAspectRatio } from '../../api/types/ProjectExtendedResponseAspectRatio';

export const ProjectExtendedResponseAspectRatio: core.serialization.Schema<
  ProjectExtendedResponseAspectRatio.Raw,
  ElevenLabs.ProjectExtendedResponseAspectRatio
> = projectExtendedResponseAspectRatio;

export declare namespace ProjectExtendedResponseAspectRatio {
  export type Raw = '16:9' | '9:16' | '4:5' | '1:1';
}
