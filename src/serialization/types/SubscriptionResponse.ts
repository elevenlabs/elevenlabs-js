import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  subscriptionResponseRequest,
  subscriptionResponseResponse,
} from '../../api/types/SubscriptionResponse';
import type { BillingPeriod } from './BillingPeriod';
import type { CharacterRefreshPeriod } from './CharacterRefreshPeriod';
import type { Currency } from './Currency';
import type { Price } from './Price';
import type { SubscriptionResponseMaxCreditLimitExtension } from './SubscriptionResponseMaxCreditLimitExtension';
import type { SubscriptionStatusType } from './SubscriptionStatusType';

export const SubscriptionResponse: core.serialization.Schema<
  SubscriptionResponse.Raw,
  ElevenLabs.SubscriptionResponse
> = subscriptionResponseResponse;

export declare namespace SubscriptionResponse {
  export interface Raw {
    tier: string;
    character_count: number;
    character_limit: number;
    max_character_limit_extension: number | null;
    max_credit_limit_extension: SubscriptionResponseMaxCreditLimitExtension.Raw;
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
  }
}
