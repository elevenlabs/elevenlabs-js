import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { userRequest, userResponse } from '../../api/types/User';
import type { SeatType } from './SeatType';
import type { SubscriptionResponse } from './SubscriptionResponse';

export const User: core.serialization.Schema<User.Raw, ElevenLabs.User> = userResponse;

export declare namespace User {
  export interface Raw {
    user_id: string;
    workspace_id: string;
    subscription: SubscriptionResponse.Raw;
    is_new_user: boolean;
    can_use_delayed_payment_methods: boolean;
    is_onboarding_completed: boolean;
    is_onboarding_checklist_completed: boolean;
    show_compliance_terms?: boolean | null;
    first_name?: string | null;
    email: string;
    picture?: string | null;
    is_api_key_hashed?: boolean | null;
    xi_api_key_preview?: string | null;
    referral_link_code?: string | null;
    partnerstack_partner_default_link?: string | null;
    created_at: number;
    seat_type: SeatType.Raw;
  }
}
