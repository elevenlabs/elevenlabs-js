import * as core from '../../core';

export const ShareOptionResponseModelType = {
  User: 'user',
  Group: 'group',
  Key: 'key',
} as const;

export type ShareOptionResponseModelType =
  (typeof ShareOptionResponseModelType)[keyof typeof ShareOptionResponseModelType];

export const shareOptionResponseModelType: core.serialization.Schema<
  any,
  ShareOptionResponseModelType
> = core.serialization.enum_(['user', 'group', 'key']);
