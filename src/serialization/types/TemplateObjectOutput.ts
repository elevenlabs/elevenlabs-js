import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  templateObjectOutputRequest,
  templateObjectOutputResponse,
} from '../../api/types/TemplateObjectOutput';
import type { TemplateObjectOutputFailureReason } from './TemplateObjectOutputFailureReason';
import type { TemplateObjectOutputType } from './TemplateObjectOutputType';
import type { TemplateOutput } from './TemplateOutput';
import type { TemplateRunStatus } from './TemplateRunStatus';

export const TemplateObjectOutput: core.serialization.Schema<
  TemplateObjectOutput.Raw,
  ElevenLabs.TemplateObjectOutput
> = templateObjectOutputResponse as unknown as core.serialization.Schema<
  TemplateObjectOutput.Raw,
  ElevenLabs.TemplateObjectOutput
>;

export declare namespace TemplateObjectOutput {
  export interface Raw {
    id: string;
    status: TemplateRunStatus.Raw;
    failure_reason?: TemplateObjectOutputFailureReason.Raw | null;
    error_message?: string | null;
    type: TemplateObjectOutputType.Raw;
    content?: Record<string, TemplateOutput.Raw> | null;
  }
}
