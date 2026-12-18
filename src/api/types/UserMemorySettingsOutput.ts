import * as core from '../../core';
import { UserMemoryScale, userMemoryScale } from './UserMemoryScale';
import { IdentityPolicyOutput, identityPolicyOutput } from './IdentityPolicyOutput';

/**
 * Whether an agent remembers its end users, and how much of it it carries.
 */
export interface UserMemorySettingsOutput {
  /** Whether this agent reads and writes what it remembers about its users. User memories are for business or professional use only, and their use is covered by the ElevenLabs Data Processing Addendum. Each agent remembers its users apart: no agent reads what another learned. Memories are built from the agent's stored conversations, so a value its conversation history redaction removes is never remembered. Keeping special category data in memories requires a lawful basis and the notices and consents the DPA and the ElevenAgent Terms require; health data also requires a HIPAA BAA that permits processing it. Tell end users that the agent remembers them across conversations and give them a way to opt out; erase a user's memories with the Erase User Memory endpoint. */
  enabled?: boolean;
  /** How much of a user's history an agent carries into the prompt. */
  scale?: UserMemoryScale;
  /** Which end users an agent feature recognizes. Each feature that acts for an end
user embeds its own, with its own default. */
  identityPolicy?: IdentityPolicyOutput;
}
/**
 * zurg schema for the UserMemorySettingsOutput model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const userMemorySettingsOutput: core.serialization.Schema<any, UserMemorySettingsOutput> =
  core.serialization.object({
    enabled: core.serialization.boolean().optional(),
    scale: core.serialization.lazy(() => userMemoryScale).optional(),
    identityPolicy: core.serialization.property(
      'identity_policy',
      core.serialization.lazy(() => identityPolicyOutput).optional(),
    ),
  });
export const userMemorySettingsOutputResponse = userMemorySettingsOutput;
export const userMemorySettingsOutputRequest = userMemorySettingsOutput;
