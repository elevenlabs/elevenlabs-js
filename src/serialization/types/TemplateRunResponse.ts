import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  templateRunResponseRequest,
  templateRunResponseResponse,
} from '../../api/types/TemplateRunResponse';
import type { TemplateOutput } from './TemplateOutput';
import type { TemplateRunStatus } from './TemplateRunStatus';

export const TemplateRunResponse: core.serialization.Schema<
  TemplateRunResponse.Raw,
  ElevenLabs.TemplateRunResponse
> = templateRunResponseResponse;

export declare namespace TemplateRunResponse {
  export interface Raw {
    id: string;
    template_id: string;
    version_id: string;
    status: TemplateRunStatus.Raw;
    outputs: Record<string, TemplateOutput.Raw>;
  }
}
