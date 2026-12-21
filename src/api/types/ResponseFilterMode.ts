import * as core from '../../core';

export const ResponseFilterMode = {
  All: 'all',
  Allow: 'allow',
  HideAll: 'hide_all',
} as const;

export type ResponseFilterMode = (typeof ResponseFilterMode)[keyof typeof ResponseFilterMode];

export const responseFilterMode: core.serialization.Schema<any, ResponseFilterMode> =
  core.serialization.enum_(['all', 'allow', 'hide_all']);
