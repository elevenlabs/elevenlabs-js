import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templateSummaryRequest, templateSummaryResponse } from '../../api/types/TemplateSummary';
import type { TemplateVersion } from './TemplateVersion';

export const TemplateSummary: core.serialization.Schema<
  TemplateSummary.Raw,
  ElevenLabs.TemplateSummary
> = templateSummaryResponse;

export declare namespace TemplateSummary {
  export interface Raw {
    id: string;
    name: string;
    description?: string | null;
    versions: TemplateVersion.Raw[];
    has_more_versions: boolean;
  }
}
