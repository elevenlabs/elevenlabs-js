import * as core from '../../core';

export const ContextualUpdateType = {
  ContextualUpdate: 'contextual_update',
} as const;

export type ContextualUpdateType = (typeof ContextualUpdateType)[keyof typeof ContextualUpdateType];

export const contextualUpdateType: core.serialization.Schema<any, ContextualUpdateType> =
  core.serialization.stringLiteral('contextual_update');
