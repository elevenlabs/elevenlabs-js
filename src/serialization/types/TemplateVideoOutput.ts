import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  templateVideoOutputRequest,
  templateVideoOutputResponse,
} from '../../api/types/TemplateVideoOutput';
import type { TemplateRunStatus } from './TemplateRunStatus';
import type { TemplateVideoOutputFailureReason } from './TemplateVideoOutputFailureReason';
import type { TemplateVideoOutputType } from './TemplateVideoOutputType';

export const TemplateVideoOutput: core.serialization.Schema<
  TemplateVideoOutput.Raw,
  ElevenLabs.TemplateVideoOutput
> = templateVideoOutputResponse as unknown as core.serialization.Schema<
  TemplateVideoOutput.Raw,
  ElevenLabs.TemplateVideoOutput
>;

export declare namespace TemplateVideoOutput {
  export interface Raw {
    id: string;
    status: TemplateRunStatus.Raw;
    failure_reason?: TemplateVideoOutputFailureReason.Raw | null;
    error_message?: string | null;
    content_url?: string | null;
    content_mime_type?: string | null;
    type: TemplateVideoOutputType.Raw;
  }
}
