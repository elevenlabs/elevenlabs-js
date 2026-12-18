import * as core from '../../../../../../core';

export const Permissions21 = {
  All: 'all',
} as const;

export type Permissions21 = (typeof Permissions21)[keyof typeof Permissions21];

export const permissions21: core.serialization.Schema<any, Permissions21> =
  core.serialization.stringLiteral('all');
