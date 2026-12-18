import * as core from '../../core';

export const AuthConnectionStatus = {
  Active: 'active',
  RefreshFailed: 'refresh_failed',
  Revoked: 'revoked',
  CredentialInvalid: 'credential_invalid',
} as const;

export type AuthConnectionStatus = (typeof AuthConnectionStatus)[keyof typeof AuthConnectionStatus];

export const authConnectionStatus: core.serialization.Schema<any, AuthConnectionStatus> =
  core.serialization.enum_(['active', 'refresh_failed', 'revoked', 'credential_invalid']);
