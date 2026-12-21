import * as core from '../../core';

export const SystemToolConfigInputType = {
  System: 'system',
} as const;

export type SystemToolConfigInputType =
  (typeof SystemToolConfigInputType)[keyof typeof SystemToolConfigInputType];

export const systemToolConfigInputType: core.serialization.Schema<any, SystemToolConfigInputType> =
  core.serialization.stringLiteral('system');
