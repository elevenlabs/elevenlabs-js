import * as core from '../../core';

export const WhatsAppAuthResponseProvider = {
  Whatsapp: 'whatsapp',
} as const;

export type WhatsAppAuthResponseProvider =
  (typeof WhatsAppAuthResponseProvider)[keyof typeof WhatsAppAuthResponseProvider];

export const whatsAppAuthResponseProvider: core.serialization.Schema<
  any,
  WhatsAppAuthResponseProvider
> = core.serialization.stringLiteral('whatsapp');
