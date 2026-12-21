import * as core from '../../core';

export const SipTransferOutputType = {
  SipTrunk: 'sip_trunk',
} as const;

export type SipTransferOutputType =
  (typeof SipTransferOutputType)[keyof typeof SipTransferOutputType];

export const sipTransferOutputType: core.serialization.Schema<any, SipTransferOutputType> =
  core.serialization.stringLiteral('sip_trunk');
