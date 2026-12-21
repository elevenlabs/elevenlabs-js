import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  receptionUpdateStaffRequestPatchRequest,
  receptionUpdateStaffRequestPatchResponse,
} from '../../../../../../api/resources/reception/resources/staff/types/ReceptionUpdateStaffRequestPatch';
import type { ReceptionGroupMembership } from '../../../../../types/ReceptionGroupMembership';
import type { WorkingHours } from '../../../../../types/WorkingHours';
import type { PhoneNumberOptional } from '../../../../../../api/types/PhoneNumberOptional';
import type { StrippedStr } from '../../../../../../api/types/StrippedStr';

export const ReceptionUpdateStaffRequestPatch: core.serialization.Schema<
  ReceptionUpdateStaffRequestPatch.Raw,
  ElevenLabs.reception.staff.ReceptionUpdateStaffRequestPatch
> = receptionUpdateStaffRequestPatchResponse as unknown as core.serialization.Schema<
  ReceptionUpdateStaffRequestPatch.Raw,
  ElevenLabs.reception.staff.ReceptionUpdateStaffRequestPatch
>;

export declare namespace ReceptionUpdateStaffRequestPatch {
  export interface Raw {
    groups?: ReceptionGroupMembership.Raw[] | null;
    ungrouped_rank?: number | null;
    name?: StrippedStr | null;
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
