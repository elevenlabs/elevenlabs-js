import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subscriptionRequest, subscriptionResponse1 } from '../../api/types/Subscription';
import type { BillingPeriod } from './BillingPeriod';
import type { CharacterRefreshPeriod } from './CharacterRefreshPeriod';
import type { Currency } from './Currency';
import type { InvoiceResponse } from './InvoiceResponse';
import type { Price } from './Price';
import type { SubscriptionMaxCreditLimitExtension } from './SubscriptionMaxCreditLimitExtension';
import type { SubscriptionPendingChange } from './SubscriptionPendingChange';
import type { SubscriptionStatusType } from './SubscriptionStatusType';

export const Subscription: core.serialization.Schema<Subscription.Raw, ElevenLabs.Subscription> =
  subscriptionResponse1;

export declare namespace Subscription {
  export interface Raw {
    tier: string;
    character_count: number;
    character_limit: number;
    max_character_limit_extension: number | null;
    max_credit_limit_extension: SubscriptionMaxCreditLimitExtension.Raw;
    can_extend_character_limit: boolean;
    allowed_to_extend_character_limit: boolean;
    next_character_count_reset_unix?: number | null;
    voice_slots_used: number;
    professional_voice_slots_used: number;
    professional_voice_slots_used_in_workspace: number;
    voice_limit: number;
    max_voice_add_edits?: number | null;
    voice_add_edit_counter: number;
    professional_voice_limit: number;
    can_extend_voice_limit: boolean;
    can_use_instant_voice_cloning: boolean;
    can_use_professional_voice_cloning: boolean;
    currency?: Currency.Raw | null;
    current_overage: Price.Raw;
    status: SubscriptionStatusType.Raw;
    billing_period?: BillingPeriod.Raw | null;
    character_refresh_period?: CharacterRefreshPeriod.Raw | null;
    next_invoice?: InvoiceResponse.Raw | null;
    open_invoices: InvoiceResponse.Raw[];
    has_open_invoices: boolean;
    cancels_immediately?: boolean | null;
    pending_change?: SubscriptionPendingChange.Raw | null;
    has_used_starter_coupon_on_account?: boolean | null;
    has_used_creator_coupon_on_account?: boolean | null;
    is_eligible_for_starter_promo?: boolean | null;
  }
}
