import * as core from '../../core';

export const AttachedUserDataCollectionRefSource = {
  User: 'user',
} as const;

export type AttachedUserDataCollectionRefSource =
  (typeof AttachedUserDataCollectionRefSource)[keyof typeof AttachedUserDataCollectionRefSource];

export const attachedUserDataCollectionRefSource: core.serialization.Schema<
  any,
  AttachedUserDataCollectionRefSource
> = core.serialization.stringLiteral('user');
