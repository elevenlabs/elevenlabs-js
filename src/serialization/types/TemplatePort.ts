import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { templatePortRequest, templatePortResponse } from '../../api/types/TemplatePort';
import type { ContentSchema } from './ContentSchema';

export const TemplatePort: core.serialization.Schema<TemplatePort.Raw, ElevenLabs.TemplatePort> =
  templatePortResponse;

export declare namespace TemplatePort {
  export interface Raw {
    id: string;
    content_schema: ContentSchema.Raw;
  }
}
