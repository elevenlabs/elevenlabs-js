import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { projectResponseAspectRatio } from '../../api/types/ProjectResponseAspectRatio';

export const ProjectResponseAspectRatio: core.serialization.Schema<
  ProjectResponseAspectRatio.Raw,
  ElevenLabs.ProjectResponseAspectRatio
> = projectResponseAspectRatio;

export declare namespace ProjectResponseAspectRatio {
  export type Raw = '16:9' | '9:16' | '4:5' | '1:1';
}
