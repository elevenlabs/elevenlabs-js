import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateRunStatus } from '../../api/types/TemplateRunStatus';

export const TemplateRunStatus: core.serialization.Schema<
  TemplateRunStatus.Raw,
  ElevenLabs.TemplateRunStatus
> = templateRunStatus;

export declare namespace TemplateRunStatus {
  export type Raw = 'pending' | 'generating' | 'completed' | 'failed';
}
