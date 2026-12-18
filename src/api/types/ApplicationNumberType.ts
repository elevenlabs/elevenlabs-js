import * as core from '../../core';

export const ApplicationNumberType = {
  Local: 'local',
  Mobile: 'mobile',
} as const;

export type ApplicationNumberType =
  (typeof ApplicationNumberType)[keyof typeof ApplicationNumberType];

export const applicationNumberType: core.serialization.Schema<any, ApplicationNumberType> =
  core.serialization.enum_(['local', 'mobile']);
