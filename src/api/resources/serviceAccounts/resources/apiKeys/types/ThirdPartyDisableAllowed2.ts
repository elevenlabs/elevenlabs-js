import * as core from '../../../../../../core';

export const ThirdPartyDisableAllowed2 = {
  Clear: 'clear',
  NoUpdate: 'no_update',
} as const;

export type ThirdPartyDisableAllowed2 =
  (typeof ThirdPartyDisableAllowed2)[keyof typeof ThirdPartyDisableAllowed2];

export const thirdPartyDisableAllowed2: core.serialization.Schema<any, ThirdPartyDisableAllowed2> =
  core.serialization.enum_(['clear', 'no_update']);
