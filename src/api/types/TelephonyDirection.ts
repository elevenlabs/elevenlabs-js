import * as core from '../../core';

export const TelephonyDirection = {
  Inbound: 'inbound',
  Outbound: 'outbound',
} as const;

export type TelephonyDirection = (typeof TelephonyDirection)[keyof typeof TelephonyDirection];

export const telephonyDirection: core.serialization.Schema<any, TelephonyDirection> =
  core.serialization.enum_(['inbound', 'outbound']);
