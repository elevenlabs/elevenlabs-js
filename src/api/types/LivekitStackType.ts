import * as core from '../../core';

export const LivekitStackType = {
  Standard: 'standard',
  Static: 'static',
} as const;

export type LivekitStackType = (typeof LivekitStackType)[keyof typeof LivekitStackType];

export const livekitStackType: core.serialization.Schema<any, LivekitStackType> =
  core.serialization.enum_(['standard', 'static']);
