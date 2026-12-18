import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  templateArrayOutputRequest,
  templateArrayOutputResponse,
} from '../../api/types/TemplateArrayOutput';
import type { TemplateArrayOutputFailureReason } from './TemplateArrayOutputFailureReason';
import type { TemplateArrayOutputType } from './TemplateArrayOutputType';
import type { TemplateOutput } from './TemplateOutput';
import type { TemplateRunStatus } from './TemplateRunStatus';

export const TemplateArrayOutput: core.serialization.Schema<
  TemplateArrayOutput.Raw,
  ElevenLabs.TemplateArrayOutput
> = templateArrayOutputResponse as unknown as core.serialization.Schema<
  TemplateArrayOutput.Raw,
  ElevenLabs.TemplateArrayOutput
>;

export declare namespace TemplateArrayOutput {
  export interface Raw {
    id: string;
    status: TemplateRunStatus.Raw;
    failure_reason?: TemplateArrayOutputFailureReason.Raw | null;
    error_message?: string | null;
    type: TemplateArrayOutputType.Raw;
    content?: TemplateOutput.Raw[] | null;
    next_cursor?: string | null;
    has_more?: boolean | null;
  }
}
