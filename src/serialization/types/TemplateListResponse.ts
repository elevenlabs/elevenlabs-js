import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  templateListResponseRequest,
  templateListResponseResponse,
} from '../../api/types/TemplateListResponse';
import type { TemplateSummary } from './TemplateSummary';

export const TemplateListResponse: core.serialization.Schema<
  TemplateListResponse.Raw,
  ElevenLabs.TemplateListResponse
> = templateListResponseResponse;

export declare namespace TemplateListResponse {
  export interface Raw {
    templates: TemplateSummary.Raw[];
    next_cursor: string | null;
    has_more?: boolean | null;
  }
}
