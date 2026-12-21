import * as core from '../../core';

export const TransferTypeEnum = {
  Blind: 'blind',
  Conference: 'conference',
  SipRefer: 'sip_refer',
} as const;

export type TransferTypeEnum = (typeof TransferTypeEnum)[keyof typeof TransferTypeEnum];

export const transferTypeEnum: core.serialization.Schema<any, TransferTypeEnum> =
  core.serialization.enum_(['blind', 'conference', 'sip_refer']);
