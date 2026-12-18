import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  templateRunListResponseRequest,
  templateRunListResponseResponse,
} from '../../api/types/TemplateRunListResponse';
import type { TemplateRunResponse } from './TemplateRunResponse';

export const TemplateRunListResponse: core.serialization.Schema<
  TemplateRunListResponse.Raw,
  ElevenLabs.TemplateRunListResponse
> = templateRunListResponseResponse;

export declare namespace TemplateRunListResponse {
  export interface Raw {
    runs: TemplateRunResponse.Raw[];
    next_cursor: string | null;
    has_more?: boolean | null;
  }
}
