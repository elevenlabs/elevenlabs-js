import * as core from '../../core';

export const SipLogMessageDirection = {
  In: 'in',
  Out: 'out',
} as const;

export type SipLogMessageDirection =
  (typeof SipLogMessageDirection)[keyof typeof SipLogMessageDirection];

export const sipLogMessageDirection: core.serialization.Schema<any, SipLogMessageDirection> =
  core.serialization.enum_(['in', 'out']);
