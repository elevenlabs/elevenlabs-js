import * as core from '../../core';

export const ContextUsageType = {
  ContextUsage: 'context_usage',
} as const;

export type ContextUsageType = (typeof ContextUsageType)[keyof typeof ContextUsageType];

export const contextUsageType: core.serialization.Schema<any, ContextUsageType> =
  core.serialization.stringLiteral('context_usage');
