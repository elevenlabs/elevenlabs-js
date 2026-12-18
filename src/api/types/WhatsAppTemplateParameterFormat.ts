import * as core from '../../core';

export const WhatsAppTemplateParameterFormat = {
  Positional: 'POSITIONAL',
  Named: 'NAMED',
} as const;

export type WhatsAppTemplateParameterFormat =
  (typeof WhatsAppTemplateParameterFormat)[keyof typeof WhatsAppTemplateParameterFormat];

export const whatsAppTemplateParameterFormat: core.serialization.Schema<
  any,
  WhatsAppTemplateParameterFormat
> = core.serialization.enum_(['POSITIONAL', 'NAMED']);
