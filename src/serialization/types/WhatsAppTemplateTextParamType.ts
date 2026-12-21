import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { whatsAppTemplateTextParamType } from '../../api/types/WhatsAppTemplateTextParamType';

export const WhatsAppTemplateTextParamType: core.serialization.Schema<
  WhatsAppTemplateTextParamType.Raw,
  ElevenLabs.WhatsAppTemplateTextParamType
> = whatsAppTemplateTextParamType;

export declare namespace WhatsAppTemplateTextParamType {
  export type Raw = 'text';
}
