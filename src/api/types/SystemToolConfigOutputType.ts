import * as core from '../../core';

export const SystemToolConfigOutputType = {
  System: 'system',
} as const;

export type SystemToolConfigOutputType =
  (typeof SystemToolConfigOutputType)[keyof typeof SystemToolConfigOutputType];

export const systemToolConfigOutputType: core.serialization.Schema<
  any,
  SystemToolConfigOutputType
> = core.serialization.stringLiteral('system');
