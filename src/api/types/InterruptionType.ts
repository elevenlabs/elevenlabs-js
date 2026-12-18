import * as core from '../../core';

export const InterruptionType = {
  Interruption: 'interruption',
} as const;

export type InterruptionType = (typeof InterruptionType)[keyof typeof InterruptionType];

export const interruptionType: core.serialization.Schema<any, InterruptionType> =
  core.serialization.stringLiteral('interruption');
