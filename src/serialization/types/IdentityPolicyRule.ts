import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  identityPolicyRuleRequest,
  identityPolicyRuleResponse,
} from '../../api/types/IdentityPolicyRule';
import type { IdentityVerificationMethod } from './IdentityVerificationMethod';

export const IdentityPolicyRule: core.serialization.Schema<
  IdentityPolicyRule.Raw,
  ElevenLabs.IdentityPolicyRule
> = identityPolicyRuleResponse;

export declare namespace IdentityPolicyRule {
  export interface Raw {
    verification_method: IdentityVerificationMethod.Raw;
  }
}
