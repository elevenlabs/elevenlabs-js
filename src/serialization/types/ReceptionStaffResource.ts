import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionStaffResourceRequest,
  receptionStaffResourceResponse,
} from '../../api/types/ReceptionStaffResource';
import type { ReceptionGroupMembership } from './ReceptionGroupMembership';
import type { WorkingHours } from './WorkingHours';
import type { PhoneNumberOptional } from '../../api/types/PhoneNumberOptional';
import type { StrippedStr } from '../../api/types/StrippedStr';
import type { UnixTimestamp } from '../../api/types/UnixTimestamp';

export const ReceptionStaffResource: core.serialization.Schema<
  ReceptionStaffResource.Raw,
  ElevenLabs.ReceptionStaffResource
> = receptionStaffResourceResponse;

export declare namespace ReceptionStaffResource {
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
    id: string;
    created_at_unix?: UnixTimestamp | null;
    updated_at_unix?: UnixTimestamp | null;
  }
}
