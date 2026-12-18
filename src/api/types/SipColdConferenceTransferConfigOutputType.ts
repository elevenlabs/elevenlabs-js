import * as core from '../../core';

export const SipColdConferenceTransferConfigOutputType = {
  SipColdConferenceTransfer: 'sip_cold_conference_transfer',
} as const;

export type SipColdConferenceTransferConfigOutputType =
  (typeof SipColdConferenceTransferConfigOutputType)[keyof typeof SipColdConferenceTransferConfigOutputType];

export const sipColdConferenceTransferConfigOutputType: core.serialization.Schema<
  any,
  SipColdConferenceTransferConfigOutputType
> = core.serialization.stringLiteral('sip_cold_conference_transfer');
