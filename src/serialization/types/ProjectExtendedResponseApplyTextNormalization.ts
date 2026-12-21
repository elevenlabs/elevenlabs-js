import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { projectExtendedResponseApplyTextNormalization } from '../../api/types/ProjectExtendedResponseApplyTextNormalization';

export const ProjectExtendedResponseApplyTextNormalization: core.serialization.Schema<
  ProjectExtendedResponseApplyTextNormalization.Raw,
  ElevenLabs.ProjectExtendedResponseApplyTextNormalization
> = projectExtendedResponseApplyTextNormalization;

export declare namespace ProjectExtendedResponseApplyTextNormalization {
  export type Raw = 'auto' | 'on' | 'off' | 'apply_english';
}
