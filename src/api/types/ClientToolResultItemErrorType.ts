import * as core from '../../core';

export const ClientToolResultItemErrorType = {
  UserRejected: 'user_rejected',
  ExternalServer: 'external_server',
  ExternalClient: 'external_client',
  CustomerAuth: 'customer_auth',
  ClientTimeout: 'client_timeout',
  Unknown: 'unknown',
} as const;

export type ClientToolResultItemErrorType =
  (typeof ClientToolResultItemErrorType)[keyof typeof ClientToolResultItemErrorType];

export const clientToolResultItemErrorType: core.serialization.Schema<
  any,
  ClientToolResultItemErrorType
> = core.serialization.enum_([
  'user_rejected',
  'external_server',
  'external_client',
  'customer_auth',
  'client_timeout',
  'unknown',
]);
