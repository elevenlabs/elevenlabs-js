import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  receptionCreateStaffRequestRequest,
  receptionCreateStaffRequestResponse,
} from '../../../../../../api/resources/reception/resources/staff/types/ReceptionCreateStaffRequest';
import type { ReceptionGroupMembership } from '../../../../../types/ReceptionGroupMembership';
import type { WorkingHours } from '../../../../../types/WorkingHours';
import type { PhoneNumberOptional } from '../../../../../../api/types/PhoneNumberOptional';
import type { StrippedStr } from '../../../../../../api/types/StrippedStr';

export const ReceptionCreateStaffRequest: core.serialization.Schema<
  ReceptionCreateStaffRequest.Raw,
  ElevenLabs.reception.staff.ReceptionCreateStaffRequest
> = receptionCreateStaffRequestResponse as unknown as core.serialization.Schema<
  ReceptionCreateStaffRequest.Raw,
  ElevenLabs.reception.staff.ReceptionCreateStaffRequest
>;

export declare namespace ReceptionCreateStaffRequest {
  export interface Raw {
    groups?: ReceptionGroupMembership.Raw[] | null;
    ungrouped_rank?: number | null;
    name: StrippedStr;
    description?: StrippedStr | null;
    is_active?: boolean | null;
    email?: string | null;
    phone?: PhoneNumberOptional | null;
    sms_notifications_opted_in?: boolean | null;
    photo_url?: string | null;
    location_id?: string | null;
    working_hours?: WorkingHours.Raw | null;
    display_on_booking_page?: boolean | null;
    customer_facing_name?: StrippedStr | null;
  }
}
