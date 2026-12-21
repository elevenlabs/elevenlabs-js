import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  templateAudioOutputRequest,
  templateAudioOutputResponse,
} from '../../api/types/TemplateAudioOutput';
import type { TemplateAudioOutputFailureReason } from './TemplateAudioOutputFailureReason';
import type { TemplateAudioOutputType } from './TemplateAudioOutputType';
import type { TemplateRunStatus } from './TemplateRunStatus';

export const TemplateAudioOutput: core.serialization.Schema<
  TemplateAudioOutput.Raw,
  ElevenLabs.TemplateAudioOutput
> = templateAudioOutputResponse as unknown as core.serialization.Schema<
  TemplateAudioOutput.Raw,
  ElevenLabs.TemplateAudioOutput
>;

export declare namespace TemplateAudioOutput {
  export interface Raw {
    id: string;
    status: TemplateRunStatus.Raw;
    failure_reason?: TemplateAudioOutputFailureReason.Raw | null;
    error_message?: string | null;
    content_url?: string | null;
    content_mime_type?: string | null;
    type: TemplateAudioOutputType.Raw;
  }
}
