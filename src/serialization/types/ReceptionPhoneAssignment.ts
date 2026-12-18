import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionPhoneAssignmentRequest,
  receptionPhoneAssignmentResponse,
} from '../../api/types/ReceptionPhoneAssignment';
import type { ApplicationNumberType } from './ApplicationNumberType';
import type { ReceptionPhoneAssignmentDeactivationReason } from './ReceptionPhoneAssignmentDeactivationReason';
import type { ReceptionPhoneProvider } from './ReceptionPhoneProvider';
import type { ReceptionPhoneRegulatoryStatus } from './ReceptionPhoneRegulatoryStatus';
import type { CountryCode } from '../../api/types/CountryCode';
import type { PhoneNumber } from '../../api/types/PhoneNumber';
import type { UnixTimestamp } from '../../api/types/UnixTimestamp';

export const ReceptionPhoneAssignment: core.serialization.Schema<
  ReceptionPhoneAssignment.Raw,
  ElevenLabs.ReceptionPhoneAssignment
> = receptionPhoneAssignmentResponse;

export declare namespace ReceptionPhoneAssignment {
  export interface Raw {
    phone_number?: PhoneNumber | null;
    is_byo?: boolean | null;
    provider?: ReceptionPhoneProvider.Raw | null;
    nanp_area_code?: number | null;
    customer_facing_agent_id?: string | null;
    deactivated_at_unix?: number | null;
    deactivation_reason?: ReceptionPhoneAssignmentDeactivationReason.Raw | null;
    regulatory_status?: ReceptionPhoneRegulatoryStatus.Raw | null;
    regulatory_number_type?: ApplicationNumberType.Raw | null;
    regulatory_country?: CountryCode | null;
    id: string;
    created_at_unix?: UnixTimestamp | null;
    updated_at_unix?: UnixTimestamp | null;
    is_active?: boolean | null;
    accepts_public_calls?: boolean | null;
  }
}
