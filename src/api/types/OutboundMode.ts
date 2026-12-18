import * as core from '../../core';

export const OutboundMode = {
  Voice: 'voice',
  Message: 'message',
} as const;

export type OutboundMode = (typeof OutboundMode)[keyof typeof OutboundMode];

export const outboundMode: core.serialization.Schema<any, OutboundMode> = core.serialization.enum_([
  'voice',
  'message',
]);
