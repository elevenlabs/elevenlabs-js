import * as core from '../../../../../../core';
import { ReceptionVertical, receptionVertical } from '../../../../../types/ReceptionVertical';
import {
  ProvisionResellerWorkspaceSubscription,
  provisionResellerWorkspaceSubscription,
} from '../../../../../types/ProvisionResellerWorkspaceSubscription';
import { TeamInviteRequest, teamInviteRequest } from '../../../../../types/TeamInviteRequest';
import { CountryCode } from '../../../../../types/CountryCode';
import { SupportedLang } from '../../../../../types/SupportedLang';

export interface ReceptionProvisionResellerWorkspaceRequest {
  businessName: string;
  /** The business's vertical, used with `complete_onboarding`. Without it, onboarding picks the vertical as usual. */
  vertical?: ReceptionVertical;
  /** The country the business starts in, as a two-letter ISO 3166-1 code (`GB` for the United Kingdom, not `UK`). For a country Reception has a language for, the receptionist starts in its most common one unless `language` is given, and the business's own prices use the country's currency. A `phone_number` has to be from this country. The owner can change it in sign-up. */
  businessCountry?: CountryCode;
  /** The language the receptionist starts in, as one of Reception's language codes, such as `fr`, or `pt-br` for Brazilian Portuguese; not a locale like `fr-CA` or a name like `French`. Needs `business_country`. A language set by your default template takes precedence. */
  language?: SupportedLang;
  /** The template the receptionist starts from, used with `complete_onboarding`. It must be one businesses can choose, for the business's vertical or `other`. Without it, the receptionist starts from your default for the vertical. */
  templateId?: string;
  /** Bill the workspace's own customer instead of the reseller: it checks out and sees its billing itself, and the reseller earns a commission. Only for a reseller on standard billing. */
  chargeCustomer?: boolean;
  /** Paid tier to subscribe to. Omitted leaves the workspace with no subscription. */
  subscription?: ProvisionResellerWorkspaceSubscription;
  /** A free number from the reseller's phone pool, reserved for the workspace until onboarding binds it to the receptionist. */
  phoneNumber?: string;
  /** People to invite once the workspace exists, capped by the tier's team size. Best-effort: each outcome is in `member_results`. */
  members?: TeamInviteRequest[];
  /** Finish setup right away, as `POST /v1/reception/reseller/workspaces/{workspace_id}/complete-onboarding` does. Best-effort: `onboarding_completed_at_unix` stays null on failure, and that call can be retried. */
  completeOnboarding?: boolean;
  /** Your own key-value pairs for the workspace, such as your customer or contract id. Up to 20 keys of up to 40 characters, without `.` or `$`, and values of up to 500 characters. Not shown to the workspace's members. */
  metadata?: Record<string, string>;
  /** Client-generated key that makes a retry safe. The same key and body within 24 hours returns the first result without running again. While that first request is still running, a retry gets 409 `idempotency_key_in_progress`; a different body with the same key gets 400 `idempotency_key_reused`. A request that fails is not saved, so it can be retried with the same key. */
  idempotencyKey?: string;
}
/**
 * zurg schema for the ReceptionProvisionResellerWorkspaceRequest model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const receptionProvisionResellerWorkspaceRequest: core.serialization.Schema<
  any,
  ReceptionProvisionResellerWorkspaceRequest
> = core.serialization.object({
  businessName: core.serialization.property('business_name', core.serialization.string()),
  vertical: core.serialization.lazy(() => receptionVertical).optional(),
  businessCountry: core.serialization.property(
    'business_country',
    core.serialization.string().optional(),
  ),
  language: core.serialization.string().optional(),
  templateId: core.serialization.property('template_id', core.serialization.string().optional()),
  chargeCustomer: core.serialization.property(
    'charge_customer',
    core.serialization.boolean().optional(),
  ),
  subscription: core.serialization.lazy(() => provisionResellerWorkspaceSubscription).optional(),
  phoneNumber: core.serialization.property('phone_number', core.serialization.string().optional()),
  members: core.serialization.list(core.serialization.lazy(() => teamInviteRequest)).optional(),
  completeOnboarding: core.serialization.property(
    'complete_onboarding',
    core.serialization.boolean().optional(),
  ),
  metadata: core.serialization
    .record(core.serialization.string(), core.serialization.string())
    .optional(),
  idempotencyKey: core.serialization.property(
    'idempotency_key',
    core.serialization.string().optional(),
  ),
});
export const receptionProvisionResellerWorkspaceRequestResponse =
  receptionProvisionResellerWorkspaceRequest;
export const receptionProvisionResellerWorkspaceRequestRequest =
  receptionProvisionResellerWorkspaceRequest;
