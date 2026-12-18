import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  whatsAppTemplateRequest,
  whatsAppTemplateResponse,
} from '../../api/types/WhatsAppTemplate';
import type { WhatsAppTemplateComponent } from './WhatsAppTemplateComponent';
import type { WhatsAppTemplateParameterFormat } from './WhatsAppTemplateParameterFormat';

export const WhatsAppTemplate: core.serialization.Schema<
  WhatsAppTemplate.Raw,
  ElevenLabs.WhatsAppTemplate
> = whatsAppTemplateResponse;

export declare namespace WhatsAppTemplate {
  export interface Raw {
    name: string;
    language: string;
    parameter_format?: WhatsAppTemplateParameterFormat.Raw | null;
    components: WhatsAppTemplateComponent.Raw[];
    category?: string | null;
  }
}
