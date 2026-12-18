import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  templateBooleanOutputRequest,
  templateBooleanOutputResponse,
} from '../../api/types/TemplateBooleanOutput';
import type { TemplateBooleanOutputFailureReason } from './TemplateBooleanOutputFailureReason';
import type { TemplateBooleanOutputType } from './TemplateBooleanOutputType';
import type { TemplateRunStatus } from './TemplateRunStatus';

export const TemplateBooleanOutput: core.serialization.Schema<
  TemplateBooleanOutput.Raw,
  ElevenLabs.TemplateBooleanOutput
> = templateBooleanOutputResponse as unknown as core.serialization.Schema<
  TemplateBooleanOutput.Raw,
  ElevenLabs.TemplateBooleanOutput
>;

export declare namespace TemplateBooleanOutput {
  export interface Raw {
    id: string;
    status: TemplateRunStatus.Raw;
    failure_reason?: TemplateBooleanOutputFailureReason.Raw | null;
    error_message?: string | null;
    type: TemplateBooleanOutputType.Raw;
    content?: boolean | null;
  }
}
