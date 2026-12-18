import * as core from '../../../../core';

export const ListEnvironmentVariablesRequestType = {
  String: 'string',
  Secret: 'secret',
  AuthConnection: 'auth_connection',
} as const;

export type ListEnvironmentVariablesRequestType =
  (typeof ListEnvironmentVariablesRequestType)[keyof typeof ListEnvironmentVariablesRequestType];

export const listEnvironmentVariablesRequestType: core.serialization.Schema<
  any,
  ListEnvironmentVariablesRequestType
> = core.serialization.enum_(['string', 'secret', 'auth_connection']);
