import * as core from '../../core';

export const OutboundChannel = {
  Phone: 'phone',
  Whatsapp: 'whatsapp',
} as const;

export type OutboundChannel = (typeof OutboundChannel)[keyof typeof OutboundChannel];

export const outboundChannel: core.serialization.Schema<any, OutboundChannel> =
  core.serialization.enum_(['phone', 'whatsapp']);
