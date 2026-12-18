import * as core from '../../core';

export const ReceptionServiceKind = {
  Classic: 'classic',
  Rental: 'rental',
  Group: 'group',
} as const;

export type ReceptionServiceKind = (typeof ReceptionServiceKind)[keyof typeof ReceptionServiceKind];

export const receptionServiceKind: core.serialization.Schema<any, ReceptionServiceKind> =
  core.serialization.enum_(['classic', 'rental', 'group']);
