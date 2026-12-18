import * as core from '../../core';

export const CreateAuthConnectionEnvironmentVariableRequestType = {
  AuthConnection: 'auth_connection',
} as const;

export type CreateAuthConnectionEnvironmentVariableRequestType =
  (typeof CreateAuthConnectionEnvironmentVariableRequestType)[keyof typeof CreateAuthConnectionEnvironmentVariableRequestType];

export const createAuthConnectionEnvironmentVariableRequestType: core.serialization.Schema<
  any,
  CreateAuthConnectionEnvironmentVariableRequestType
> = core.serialization.stringLiteral('auth_connection');
