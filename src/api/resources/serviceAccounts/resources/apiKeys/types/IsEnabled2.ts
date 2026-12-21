import * as core from '../../../../../../core';

export const IsEnabled2 = {
  NoUpdate: 'no_update',
} as const;

export type IsEnabled2 = (typeof IsEnabled2)[keyof typeof IsEnabled2];

export const isEnabled2: core.serialization.Schema<any, IsEnabled2> =
  core.serialization.stringLiteral('no_update');
