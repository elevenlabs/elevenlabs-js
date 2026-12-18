import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  templateIntegerOutputRequest,
  templateIntegerOutputResponse,
} from '../../api/types/TemplateIntegerOutput';
import type { TemplateIntegerOutputFailureReason } from './TemplateIntegerOutputFailureReason';
import type { TemplateIntegerOutputType } from './TemplateIntegerOutputType';
import type { TemplateRunStatus } from './TemplateRunStatus';

export const TemplateIntegerOutput: core.serialization.Schema<
  TemplateIntegerOutput.Raw,
  ElevenLabs.TemplateIntegerOutput
> = templateIntegerOutputResponse as unknown as core.serialization.Schema<
  TemplateIntegerOutput.Raw,
  ElevenLabs.TemplateIntegerOutput
>;

export declare namespace TemplateIntegerOutput {
  export interface Raw {
    id: string;
    status: TemplateRunStatus.Raw;
    failure_reason?: TemplateIntegerOutputFailureReason.Raw | null;
    error_message?: string | null;
    type: TemplateIntegerOutputType.Raw;
    content?: number | null;
  }
}
