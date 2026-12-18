import * as core from '../../core';

export const ReceptionPhoneRegulatoryStatus = {
  Held: 'held',
  Approved: 'approved',
} as const;

export type ReceptionPhoneRegulatoryStatus =
  (typeof ReceptionPhoneRegulatoryStatus)[keyof typeof ReceptionPhoneRegulatoryStatus];

export const receptionPhoneRegulatoryStatus: core.serialization.Schema<
  any,
  ReceptionPhoneRegulatoryStatus
> = core.serialization.enum_(['held', 'approved']);
