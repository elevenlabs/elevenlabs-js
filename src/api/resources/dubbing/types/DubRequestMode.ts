import * as core from '../../../../core';

export const DubRequestMode = {
  Automatic: 'automatic',
  Manual: 'manual',
} as const;

export type DubRequestMode = (typeof DubRequestMode)[keyof typeof DubRequestMode];

export const dubRequestMode: core.serialization.Schema<any, DubRequestMode> =
  core.serialization.enum_(['automatic', 'manual']);
