import * as core from '../../core';
import { SubscriptionResponse, subscriptionResponse } from './SubscriptionResponse';
import { SeatType, seatType } from './SeatType';

export interface User {
  /** The unique identifier of the user. */
  userId: string;
  /** The unique identifier of the workspace this user's API key belongs to. */
  workspaceId: string;
  subscription: SubscriptionResponse;
  /** Whether the user is new. This field is deprecated and will be removed in the future. Use 'created_at' instead. */
  isNewUser: boolean;
  /** This field is deprecated and will be removed in a future major version. Instead use subscription.trust_on_invoice_creation. */
  canUseDelayedPaymentMethods: boolean;
  /** Whether the user's onboarding is completed. */
  isOnboardingCompleted: boolean;
  /** Whether the user's onboarding checklist is completed. */
  isOnboardingChecklistCompleted: boolean;
  /** Whether to show compliance terms (ToS, Privacy Policy, biometric consent) during onboarding. Set for users signing up from the marketing site. */
  showComplianceTerms?: boolean;
  /** First name of the user. */
  firstName?: string;
  /** Email address of the user. */
  email: string;
  /** URL of the photo from the user's sign-in provider, such as Google. Null unless requested with `include_picture`, and when there is none or it can't be read. */
  picture?: string;
  /** Whether the user's API key is hashed. */
  isApiKeyHashed?: boolean;
  /** The preview of the user's API key. */
  xiApiKeyPreview?: string;
  /** The referral link code of the user. */
  referralLinkCode?: string;
  /** The Partnerstack partner default link of the user. */
  partnerstackPartnerDefaultLink?: string;
  /** The unix timestamp of the user's creation. 0 if the user was created before the unix timestamp was added. */
  createdAt: number;
  /** Seat types for workspace members. */
  seatType: SeatType;
}
/**
 * zurg schema for the User model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const user: core.serialization.Schema<any, User> = core.serialization.object({
  userId: core.serialization.property('user_id', core.serialization.string()),
  workspaceId: core.serialization.property('workspace_id', core.serialization.string()),
  subscription: core.serialization.lazy(() => subscriptionResponse),
  isNewUser: core.serialization.property('is_new_user', core.serialization.boolean()),
  canUseDelayedPaymentMethods: core.serialization.property(
    'can_use_delayed_payment_methods',
    core.serialization.boolean(),
  ),
  isOnboardingCompleted: core.serialization.property(
    'is_onboarding_completed',
    core.serialization.boolean(),
  ),
  isOnboardingChecklistCompleted: core.serialization.property(
    'is_onboarding_checklist_completed',
    core.serialization.boolean(),
  ),
  showComplianceTerms: core.serialization.property(
    'show_compliance_terms',
    core.serialization.boolean().optional(),
  ),
  firstName: core.serialization.property('first_name', core.serialization.string().optional()),
  email: core.serialization.string(),
  picture: core.serialization.string().optional(),
  isApiKeyHashed: core.serialization.property(
    'is_api_key_hashed',
    core.serialization.boolean().optional(),
  ),
  xiApiKeyPreview: core.serialization.property(
    'xi_api_key_preview',
    core.serialization.string().optional(),
  ),
  referralLinkCode: core.serialization.property(
    'referral_link_code',
    core.serialization.string().optional(),
  ),
  partnerstackPartnerDefaultLink: core.serialization.property(
    'partnerstack_partner_default_link',
    core.serialization.string().optional(),
  ),
  createdAt: core.serialization.property('created_at', core.serialization.number()),
  seatType: core.serialization.property(
    'seat_type',
    core.serialization.lazy(() => seatType),
  ),
});
export const userResponse = user;
export const userRequest = user;
