import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  templateImageOutputRequest,
  templateImageOutputResponse,
} from '../../api/types/TemplateImageOutput';
import type { TemplateImageOutputFailureReason } from './TemplateImageOutputFailureReason';
import type { TemplateImageOutputType } from './TemplateImageOutputType';
import type { TemplateRunStatus } from './TemplateRunStatus';

export const TemplateImageOutput: core.serialization.Schema<
  TemplateImageOutput.Raw,
  ElevenLabs.TemplateImageOutput
> = templateImageOutputResponse as unknown as core.serialization.Schema<
  TemplateImageOutput.Raw,
  ElevenLabs.TemplateImageOutput
>;

export declare namespace TemplateImageOutput {
  export interface Raw {
    id: string;
    status: TemplateRunStatus.Raw;
    failure_reason?: TemplateImageOutputFailureReason.Raw | null;
    error_message?: string | null;
    content_url?: string | null;
    content_mime_type?: string | null;
    type: TemplateImageOutputType.Raw;
  }
}
