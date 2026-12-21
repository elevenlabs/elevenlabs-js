import * as core from '../../core';

export const ReceptionTurnEagerness = {
  Patient: 'patient',
  Normal: 'normal',
  Eager: 'eager',
} as const;

export type ReceptionTurnEagerness =
  (typeof ReceptionTurnEagerness)[keyof typeof ReceptionTurnEagerness];

export const receptionTurnEagerness: core.serialization.Schema<any, ReceptionTurnEagerness> =
  core.serialization.enum_(['patient', 'normal', 'eager']);
