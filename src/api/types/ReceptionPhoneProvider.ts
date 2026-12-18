import * as core from '../../core';

export const ReceptionPhoneProvider = {
  Twilio: 'twilio',
  SipTrunk: 'sip_trunk',
} as const;

export type ReceptionPhoneProvider =
  (typeof ReceptionPhoneProvider)[keyof typeof ReceptionPhoneProvider];

export const receptionPhoneProvider: core.serialization.Schema<any, ReceptionPhoneProvider> =
  core.serialization.enum_(['twilio', 'sip_trunk']);
