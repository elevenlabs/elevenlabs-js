import * as core from '../../core';
import { IdentityPolicyRule, identityPolicyRule } from './IdentityPolicyRule';

/**
 * Which end users an agent feature recognizes. Each feature that acts for an end
user embeds its own, with its own default.
 */
export interface IdentityPolicyOutput {
  /** The end user is recognized when any rule matches. `workspace_asserted`: ids your backend sends through the API, your webhooks or your own app. `challenge_verified`: identities the user proved through a challenge. `provider_asserted`: platform-provided ids, the account a user messages from as the platform (Slack, WhatsApp, Telegram) reports it; ElevenLabs does not verify who uses the account. `unverified`: identities nobody verified, such as a caller's phone number, which can be spoofed. */
  rules: IdentityPolicyRule[];
}
/**
 * zurg schema for the IdentityPolicyOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const identityPolicyOutput: core.serialization.Schema<any, IdentityPolicyOutput> =
  core.serialization.object({
    rules: core.serialization.list(core.serialization.lazy(() => identityPolicyRule)),
  });
export const identityPolicyOutputResponse = identityPolicyOutput;
export const identityPolicyOutputRequest = identityPolicyOutput;
