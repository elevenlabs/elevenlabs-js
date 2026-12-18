import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { projectImageResponseModelSource } from '../../api/types/ProjectImageResponseModelSource';

export const ProjectImageResponseModelSource: core.serialization.Schema<
  ProjectImageResponseModelSource.Raw,
  ElevenLabs.ProjectImageResponseModelSource
> = projectImageResponseModelSource;

export declare namespace ProjectImageResponseModelSource {
  export type Raw = 'upload';
}
