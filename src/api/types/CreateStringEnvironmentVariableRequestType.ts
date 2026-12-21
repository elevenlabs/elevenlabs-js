import * as core from '../../core';

export const CreateStringEnvironmentVariableRequestType = {
  String: 'string',
} as const;

export type CreateStringEnvironmentVariableRequestType =
  (typeof CreateStringEnvironmentVariableRequestType)[keyof typeof CreateStringEnvironmentVariableRequestType];

export const createStringEnvironmentVariableRequestType: core.serialization.Schema<
  any,
  CreateStringEnvironmentVariableRequestType
> = core.serialization.stringLiteral('string');
