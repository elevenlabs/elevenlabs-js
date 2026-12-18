import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  templateStringOutputRequest,
  templateStringOutputResponse,
} from '../../api/types/TemplateStringOutput';
import type { TemplateRunStatus } from './TemplateRunStatus';
import type { TemplateStringOutputFailureReason } from './TemplateStringOutputFailureReason';
import type { TemplateStringOutputType } from './TemplateStringOutputType';

export const TemplateStringOutput: core.serialization.Schema<
  TemplateStringOutput.Raw,
  ElevenLabs.TemplateStringOutput
> = templateStringOutputResponse as unknown as core.serialization.Schema<
  TemplateStringOutput.Raw,
  ElevenLabs.TemplateStringOutput
>;

export declare namespace TemplateStringOutput {
  export interface Raw {
    id: string;
    status: TemplateRunStatus.Raw;
    failure_reason?: TemplateStringOutputFailureReason.Raw | null;
    error_message?: string | null;
    type: TemplateStringOutputType.Raw;
    content?: string | null;
  }
}
