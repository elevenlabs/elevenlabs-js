import * as core from '../../core';

export const WhatsAppTemplateTextParamType = {
  Text: 'text',
} as const;

export type WhatsAppTemplateTextParamType =
  (typeof WhatsAppTemplateTextParamType)[keyof typeof WhatsAppTemplateTextParamType];

export const whatsAppTemplateTextParamType: core.serialization.Schema<
  any,
  WhatsAppTemplateTextParamType
> = core.serialization.stringLiteral('text');
