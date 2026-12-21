import * as core from '../../core';

export const ContextualUpdatePlacement = {
  InPlace: 'in_place',
  End: 'end',
} as const;

export type ContextualUpdatePlacement =
  (typeof ContextualUpdatePlacement)[keyof typeof ContextualUpdatePlacement];

export const contextualUpdatePlacement: core.serialization.Schema<any, ContextualUpdatePlacement> =
  core.serialization.enum_(['in_place', 'end']);
