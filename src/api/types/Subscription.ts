import * as core from '../../core';
import {
  SubscriptionMaxCreditLimitExtension,
  subscriptionMaxCreditLimitExtension,
} from './SubscriptionMaxCreditLimitExtension';
import { Currency, currency } from './Currency';
import { Price, price } from './Price';
import { SubscriptionStatusType, subscriptionStatusType } from './SubscriptionStatusType';
import { BillingPeriod, billingPeriod } from './BillingPeriod';
import { CharacterRefreshPeriod, characterRefreshPeriod } from './CharacterRefreshPeriod';
import { InvoiceResponse, invoiceResponse } from './InvoiceResponse';
import { SubscriptionPendingChange, subscriptionPendingChange } from './SubscriptionPendingChange';

export interface Subscription {
  /** The tier of the user's subscription. */
  tier: string;
  /** The number of characters used by the user. */
  characterCount: number;
  /** The maximum number of characters allowed in the current billing period. */
  characterLimit: number;
  /** Deprecated: use `max_credit_limit_extension`. Maximum number of characters that the character limit can be exceeded by. Managed by the workspace admin. */
  maxCharacterLimitExtension?: number;
  /** Maximum number of credits that the credit limit can be exceeded by. Managed by the workspace admin. `"unlimited"` means no cap, `0` means usage-based billing is disabled. */
  maxCreditLimitExtension: SubscriptionMaxCreditLimitExtension;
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
  /** The next invoice for the user. */
  nextInvoice?: InvoiceResponse;
  /** The open invoices for the user. */
  openInvoices: InvoiceResponse[];
  /** Whether the user has open invoices. */
  hasOpenInvoices: boolean;
  /** Whether cancelling the subscription now ends it immediately, because an unpaid invoice is being collected, rather than at the end of the billing period. */
  cancelsImmediately?: boolean;
  /** The pending change for the user. */
  pendingChange?: SubscriptionPendingChange;
  /** True if any workspace owned by this user's auth account has redeemed the starter first-month discount coupon. */
  hasUsedStarterCouponOnAccount?: boolean;
  /** True if any workspace owned by this user's auth account has redeemed the creator first-month discount coupon. */
  hasUsedCreatorCouponOnAccount?: boolean;
  /** True if this user's auth account qualifies for the Starter first-month promo, using the same check as checkout. The starter_discount feature flag still decides whether the promo is offered. */
  isEligibleForStarterPromo?: boolean;
}
/**
 * zurg schema for the Subscription model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const subscription: core.serialization.Schema<any, Subscription> = core.serialization.object(
  {
    tier: core.serialization.string(),
    characterCount: core.serialization.property('character_count', core.serialization.number()),
    characterLimit: core.serialization.property('character_limit', core.serialization.number()),
    maxCharacterLimitExtension: core.serialization.property(
      'max_character_limit_extension',
      core.serialization.number().optional(),
    ),
    maxCreditLimitExtension: core.serialization.property(
      'max_credit_limit_extension',
      core.serialization.lazy(() => subscriptionMaxCreditLimitExtension),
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
    nextInvoice: core.serialization.property(
      'next_invoice',
      core.serialization.lazy(() => invoiceResponse).optional(),
    ),
    openInvoices: core.serialization.property(
      'open_invoices',
      core.serialization.list(core.serialization.lazy(() => invoiceResponse)),
    ),
    hasOpenInvoices: core.serialization.property('has_open_invoices', core.serialization.boolean()),
    cancelsImmediately: core.serialization.property(
      'cancels_immediately',
      core.serialization.boolean().optional(),
    ),
    pendingChange: core.serialization.property(
      'pending_change',
      core.serialization.lazy(() => subscriptionPendingChange).optional(),
    ),
    hasUsedStarterCouponOnAccount: core.serialization.property(
      'has_used_starter_coupon_on_account',
      core.serialization.boolean().optional(),
    ),
    hasUsedCreatorCouponOnAccount: core.serialization.property(
      'has_used_creator_coupon_on_account',
      core.serialization.boolean().optional(),
    ),
    isEligibleForStarterPromo: core.serialization.property(
      'is_eligible_for_starter_promo',
      core.serialization.boolean().optional(),
    ),
  },
);
export const subscriptionResponse1 = subscription;
export const subscriptionRequest = subscription;
