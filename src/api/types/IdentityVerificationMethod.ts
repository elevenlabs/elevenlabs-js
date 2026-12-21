import * as core from '../../core';

export const IdentityVerificationMethod = {
  Unverified: 'unverified',
  WorkspaceAsserted: 'workspace_asserted',
  ProviderAsserted: 'provider_asserted',
  ChallengeVerified: 'challenge_verified',
} as const;

export type IdentityVerificationMethod =
  (typeof IdentityVerificationMethod)[keyof typeof IdentityVerificationMethod];

export const identityVerificationMethod: core.serialization.Schema<
  any,
  IdentityVerificationMethod
> = core.serialization.enum_([
  'unverified',
  'workspace_asserted',
  'provider_asserted',
  'challenge_verified',
]);
