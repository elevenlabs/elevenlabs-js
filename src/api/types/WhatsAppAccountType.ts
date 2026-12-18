import * as core from '../../core';

export const WhatsAppAccountType = {
  CloudApi: 'cloud_api',
  Coexistence: 'coexistence',
} as const;

export type WhatsAppAccountType = (typeof WhatsAppAccountType)[keyof typeof WhatsAppAccountType];

export const whatsAppAccountType: core.serialization.Schema<any, WhatsAppAccountType> =
  core.serialization.enum_(['cloud_api', 'coexistence']);
