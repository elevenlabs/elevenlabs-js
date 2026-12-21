import * as core from '../../core';

export const ClientErrorType = {
  ClientError: 'client_error',
} as const;

export type ClientErrorType = (typeof ClientErrorType)[keyof typeof ClientErrorType];

export const clientErrorType: core.serialization.Schema<any, ClientErrorType> =
  core.serialization.stringLiteral('client_error');
