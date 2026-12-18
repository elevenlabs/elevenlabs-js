import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  receptionProvisionResellerWorkspaceRequestRequest,
  receptionProvisionResellerWorkspaceRequestResponse,
} from '../../../../../../api/resources/reception/resources/workspaces/types/ReceptionProvisionResellerWorkspaceRequest';
import type { ProvisionResellerWorkspaceSubscription } from '../../../../../types/ProvisionResellerWorkspaceSubscription';
import type { ReceptionVertical } from '../../../../../types/ReceptionVertical';
import type { TeamInviteRequest } from '../../../../../types/TeamInviteRequest';
import type { CountryCode } from '../../../../../../api/types/CountryCode';
import type { SupportedLang } from '../../../../../../api/types/SupportedLang';

export const ReceptionProvisionResellerWorkspaceRequest: core.serialization.Schema<
  ReceptionProvisionResellerWorkspaceRequest.Raw,
  ElevenLabs.reception.workspaces.ReceptionProvisionResellerWorkspaceRequest
> = receptionProvisionResellerWorkspaceRequestResponse;

export declare namespace ReceptionProvisionResellerWorkspaceRequest {
  export interface Raw {
    business_name: string;
    vertical?: ReceptionVertical.Raw | null;
    business_country?: CountryCode | null;
    language?: SupportedLang | null;
    template_id?: string | null;
    charge_customer?: boolean | null;
    subscription?: ProvisionResellerWorkspaceSubscription.Raw | null;
    phone_number?: string | null;
    members?: TeamInviteRequest.Raw[] | null;
    complete_onboarding?: boolean | null;
    metadata?: Record<string, string> | null;
    idempotency_key?: string | null;
  }
}
