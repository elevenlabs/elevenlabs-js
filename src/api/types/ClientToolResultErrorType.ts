import * as core from '../../core';

export const ClientToolResultErrorType = {
  UserRejected: 'user_rejected',
  ExternalServer: 'external_server',
  ExternalClient: 'external_client',
  CustomerAuth: 'customer_auth',
  ClientTimeout: 'client_timeout',
  Unknown: 'unknown',
} as const;

export type ClientToolResultErrorType =
  (typeof ClientToolResultErrorType)[keyof typeof ClientToolResultErrorType];

export const clientToolResultErrorType: core.serialization.Schema<any, ClientToolResultErrorType> =
  core.serialization.enum_([
    'user_rejected',
    'external_server',
    'external_client',
    'customer_auth',
    'client_timeout',
    'unknown',
  ]);
