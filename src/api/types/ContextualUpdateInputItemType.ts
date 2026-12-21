import * as core from '../../core';

export const ContextualUpdateInputItemType = {
  ContextualUpdate: 'contextual_update',
} as const;

export type ContextualUpdateInputItemType =
  (typeof ContextualUpdateInputItemType)[keyof typeof ContextualUpdateInputItemType];

export const contextualUpdateInputItemType: core.serialization.Schema<
  any,
  ContextualUpdateInputItemType
> = core.serialization.stringLiteral('contextual_update');
