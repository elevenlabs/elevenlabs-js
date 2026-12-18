import * as core from '../../core';

export const EnvironmentVariableResponseType = {
  String: 'string',
  Secret: 'secret',
  AuthConnection: 'auth_connection',
} as const;

export type EnvironmentVariableResponseType =
  (typeof EnvironmentVariableResponseType)[keyof typeof EnvironmentVariableResponseType];

export const environmentVariableResponseType: core.serialization.Schema<
  any,
  EnvironmentVariableResponseType
> = core.serialization.enum_(['string', 'secret', 'auth_connection']);
