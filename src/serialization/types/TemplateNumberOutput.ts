import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  templateNumberOutputRequest,
  templateNumberOutputResponse,
} from '../../api/types/TemplateNumberOutput';
import type { TemplateNumberOutputFailureReason } from './TemplateNumberOutputFailureReason';
import type { TemplateNumberOutputType } from './TemplateNumberOutputType';
import type { TemplateRunStatus } from './TemplateRunStatus';

export const TemplateNumberOutput: core.serialization.Schema<
  TemplateNumberOutput.Raw,
  ElevenLabs.TemplateNumberOutput
> = templateNumberOutputResponse as unknown as core.serialization.Schema<
  TemplateNumberOutput.Raw,
  ElevenLabs.TemplateNumberOutput
>;

export declare namespace TemplateNumberOutput {
  export interface Raw {
    id: string;
    status: TemplateRunStatus.Raw;
    failure_reason?: TemplateNumberOutputFailureReason.Raw | null;
    error_message?: string | null;
    type: TemplateNumberOutputType.Raw;
    content?: number | null;
  }
}
