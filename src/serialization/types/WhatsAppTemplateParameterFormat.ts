import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { whatsAppTemplateParameterFormat } from '../../api/types/WhatsAppTemplateParameterFormat';

export const WhatsAppTemplateParameterFormat: core.serialization.Schema<
  WhatsAppTemplateParameterFormat.Raw,
  ElevenLabs.WhatsAppTemplateParameterFormat
> = whatsAppTemplateParameterFormat;

export declare namespace WhatsAppTemplateParameterFormat {
  export type Raw = 'POSITIONAL' | 'NAMED';
}
