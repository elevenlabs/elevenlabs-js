import * as core from '../../core';

export const TurnEagerness = {
  Patient: 'patient',
  Normal: 'normal',
  Eager: 'eager',
} as const;

export type TurnEagerness = (typeof TurnEagerness)[keyof typeof TurnEagerness];

export const turnEagerness: core.serialization.Schema<any, TurnEagerness> =
  core.serialization.enum_(['patient', 'normal', 'eager']);
