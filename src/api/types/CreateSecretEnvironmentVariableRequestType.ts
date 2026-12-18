import * as core from '../../core';

export const CreateSecretEnvironmentVariableRequestType = {
  Secret: 'secret',
} as const;

export type CreateSecretEnvironmentVariableRequestType =
  (typeof CreateSecretEnvironmentVariableRequestType)[keyof typeof CreateSecretEnvironmentVariableRequestType];

export const createSecretEnvironmentVariableRequestType: core.serialization.Schema<
  any,
  CreateSecretEnvironmentVariableRequestType
> = core.serialization.stringLiteral('secret');
