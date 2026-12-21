import * as core from '../../core';
import {
  IdentityVerificationMethod,
  identityVerificationMethod,
} from './IdentityVerificationMethod';

/**
 * Recognizes an end user the conversation established by `verification_method`.

Fields a rule gains later narrow what it matches and default to matching
anything, so a stored rule keeps its meaning.
 */
export interface IdentityPolicyRule {
  verificationMethod: IdentityVerificationMethod;
}
/**
 * zurg schema for the IdentityPolicyRule model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const identityPolicyRule: core.serialization.Schema<any, IdentityPolicyRule> =
  core.serialization.object({
    verificationMethod: core.serialization.property(
      'verification_method',
      core.serialization.lazy(() => identityVerificationMethod),
    ),
  });
export const identityPolicyRuleResponse = identityPolicyRule;
export const identityPolicyRuleRequest = identityPolicyRule;
