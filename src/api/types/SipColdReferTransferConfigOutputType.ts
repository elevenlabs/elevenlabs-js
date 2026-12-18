import * as core from '../../core';

export const SipColdReferTransferConfigOutputType = {
  SipColdReferTransfer: 'sip_cold_refer_transfer',
} as const;

export type SipColdReferTransferConfigOutputType =
  (typeof SipColdReferTransferConfigOutputType)[keyof typeof SipColdReferTransferConfigOutputType];

export const sipColdReferTransferConfigOutputType: core.serialization.Schema<
  any,
  SipColdReferTransferConfigOutputType
> = core.serialization.stringLiteral('sip_cold_refer_transfer');
