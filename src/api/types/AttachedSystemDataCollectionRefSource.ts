import * as core from '../../core';

export const AttachedSystemDataCollectionRefSource = {
  System: 'system',
} as const;

export type AttachedSystemDataCollectionRefSource =
  (typeof AttachedSystemDataCollectionRefSource)[keyof typeof AttachedSystemDataCollectionRefSource];

export const attachedSystemDataCollectionRefSource: core.serialization.Schema<
  any,
  AttachedSystemDataCollectionRefSource
> = core.serialization.stringLiteral('system');
