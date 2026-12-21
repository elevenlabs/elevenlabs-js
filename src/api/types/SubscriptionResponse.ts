import * as core from '../../core';
import {
  SubscriptionResponseMaxCreditLimitExtension,
  subscriptionResponseMaxCreditLimitExtension,
} from './SubscriptionResponseMaxCreditLimitExtension';
import { Currency, currency } from './Currency';
import { Price, price } from './Price';
import { SubscriptionStatusType, subscriptionStatusType } from './SubscriptionStatusType';
import { BillingPeriod, billingPeriod } from './BillingPeriod';
import { CharacterRefreshPeriod, characterRefreshPeriod } from './CharacterRefreshPeriod';

export interface SubscriptionResponse {
  /** The tier of the user's subscription. */
  tier: string;
  /** The number of characters used by the user. */
  characterCount: number;
  /** The maximum number of characters allowed in the current billing period. */
  characterLimit: number;
  /** Deprecated: use `max_credit_limit_extension`. Maximum number of characters that the character limit can be exceeded by. Managed by the workspace admin. */
  maxCharacterLimitExtension?: number;
  /** Maximum number of credits that the credit limit can be exceeded by. Managed by the workspace admin. `"unlimited"` means no cap, `0` means usage-based billing is disabled. */
  maxCreditLimitExtension: SubscriptionResponseMaxCreditLimitExtension;
  /** Whether the workspace is entitled to enter overages (usage-based billing). */
  canExtendCharacterLimit: boolean;
  /** Deprecated: use `max_credit_limit_extension != 0`. Whether the user is allowed to extend their character limit. */
  allowedToExtendCharacterLimit: boolean;
  /** The Unix timestamp of the next character count reset. */
  nextCharacterCountResetUnix?: number;
  /** The number of voice slots used by the user. */
  voiceSlotsUsed: number;
  /** The number of professional voice slots used. For consolidated billing this is the group-wide count across all workspaces in the group; see professional_voice_slots_used_in_workspace for the current workspace only. */
  professionalVoiceSlotsUsed: number;
  /** The number of professional voice slots used in the current workspace. For consolidated billing, professional_voice_slots_used counts across all workspaces in the group, while this counts only the current workspace. */
  professionalVoiceSlotsUsedInWorkspace: number;
  /** The maximum number of voice slots allowed for the user. */
  voiceLimit: number;
  /** The maximum number of voice add/edits allowed for the user. */
  maxVoiceAddEdits?: number;
  /** The number of voice add/edits used by the user. */
  voiceAddEditCounter: number;
  /** The maximum number of professional voices allowed for the user. */
  professionalVoiceLimit: number;
  /** Whether the user can extend their voice limit. */
  canExtendVoiceLimit: boolean;
  /** Whether the user can use instant voice cloning. */
  canUseInstantVoiceCloning: boolean;
  /** Whether the user can use professional voice cloning. */
  canUseProfessionalVoiceCloning: boolean;
  /** The currency of the user's subscription. */
  currency?: Currency;
  /** Currency/amount pair. */
  currentOverage: Price;
  status: SubscriptionStatusType;
  /** The billing period of the user's subscription. */
  billingPeriod?: BillingPeriod;
  /** The character refresh period of the user's subscription. */
  characterRefreshPeriod?: CharacterRefreshPeriod;
}
/**
 * zurg schema for the SubscriptionResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subscriptionResponse: core.serialization.Schema<any, SubscriptionResponse> =
  core.serialization.object({
    tier: core.serialization.string(),
    characterCount: core.serialization.property('character_count', core.serialization.number()),
    characterLimit: core.serialization.property('character_limit', core.serialization.number()),
    maxCharacterLimitExtension: core.serialization.property(
      'max_character_limit_extension',
      core.serialization.number().optional(),
    ),
    maxCreditLimitExtension: core.serialization.property(
      'max_credit_limit_extension',
      core.serialization.lazy(() => subscriptionResponseMaxCreditLimitExtension),
    ),
    canExtendCharacterLimit: core.serialization.property(
      'can_extend_character_limit',
      core.serialization.boolean(),
    ),
    allowedToExtendCharacterLimit: core.serialization.property(
      'allowed_to_extend_character_limit',
      core.serialization.boolean(),
    ),
    nextCharacterCountResetUnix: core.serialization.property(
      'next_character_count_reset_unix',
      core.serialization.number().optional(),
    ),
    voiceSlotsUsed: core.serialization.property('voice_slots_used', core.serialization.number()),
    professionalVoiceSlotsUsed: core.serialization.property(
      'professional_voice_slots_used',
      core.serialization.number(),
    ),
    professionalVoiceSlotsUsedInWorkspace: core.serialization.property(
      'professional_voice_slots_used_in_workspace',
      core.serialization.number(),
    ),
    voiceLimit: core.serialization.property('voice_limit', core.serialization.number()),
    maxVoiceAddEdits: core.serialization.property(
      'max_voice_add_edits',
      core.serialization.number().optional(),
    ),
    voiceAddEditCounter: core.serialization.property(
      'voice_add_edit_counter',
      core.serialization.number(),
    ),
    professionalVoiceLimit: core.serialization.property(
      'professional_voice_limit',
      core.serialization.number(),
    ),
    canExtendVoiceLimit: core.serialization.property(
      'can_extend_voice_limit',
      core.serialization.boolean(),
    ),
    canUseInstantVoiceCloning: core.serialization.property(
      'can_use_instant_voice_cloning',
      core.serialization.boolean(),
    ),
    canUseProfessionalVoiceCloning: core.serialization.property(
      'can_use_professional_voice_cloning',
      core.serialization.boolean(),
    ),
    currency: core.serialization.lazy(() => currency).optional(),
    currentOverage: core.serialization.property(
      'current_overage',
      core.serialization.lazy(() => price),
    ),
    status: core.serialization.lazy(() => subscriptionStatusType),
    billingPeriod: core.serialization.property(
      'billing_period',
      core.serialization.lazy(() => billingPeriod).optional(),
    ),
    characterRefreshPeriod: core.serialization.property(
      'character_refresh_period',
      core.serialization.lazy(() => characterRefreshPeriod).optional(),
    ),
  });
export const subscriptionResponseResponse = subscriptionResponse;
export const subscriptionResponseRequest = subscriptionResponse;
