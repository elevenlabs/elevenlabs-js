import * as core from '../../core';

export const TelephonyProvider = {
  Twilio: 'twilio',
  SipTrunk: 'sip_trunk',
  Exotel: 'exotel',
} as const;

export type TelephonyProvider = (typeof TelephonyProvider)[keyof typeof TelephonyProvider];

export const telephonyProvider: core.serialization.Schema<any, TelephonyProvider> =
  core.serialization.enum_(['twilio', 'sip_trunk', 'exotel']);
