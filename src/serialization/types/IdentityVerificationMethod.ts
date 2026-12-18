import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { identityVerificationMethod } from '../../api/types/IdentityVerificationMethod';

export const IdentityVerificationMethod: core.serialization.Schema<
  IdentityVerificationMethod.Raw,
  ElevenLabs.IdentityVerificationMethod
> = identityVerificationMethod;

export declare namespace IdentityVerificationMethod {
  export type Raw =
    | 'unverified'
    | 'workspace_asserted'
    | 'provider_asserted'
    | 'challenge_verified';
}
