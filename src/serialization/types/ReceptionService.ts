import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionServiceRequest,
  receptionServiceResponse,
} from '../../api/types/ReceptionService';
import type { PricingMode } from './PricingMode';
import type { ReceptionAddOn } from './ReceptionAddOn';
import type { ReceptionGroupMembership } from './ReceptionGroupMembership';
import type { ReceptionIntakeQuestion } from './ReceptionIntakeQuestion';
import type { ReceptionServiceKind } from './ReceptionServiceKind';
import type { ReceptionServicePromotion } from './ReceptionServicePromotion';
import type { ReceptionServiceVariant } from './ReceptionServiceVariant';
import type { ServiceLocationType } from './ServiceLocationType';
import type { StrippedStr } from '../../api/types/StrippedStr';
import type { UnixTimestamp } from '../../api/types/UnixTimestamp';

export const ReceptionService: core.serialization.Schema<
  ReceptionService.Raw,
  ElevenLabs.ReceptionService
> = receptionServiceResponse;

export declare namespace ReceptionService {
  export interface Raw {
    pricing_mode?: PricingMode.Raw | null;
    intake_questions?: ReceptionIntakeQuestion.Raw[] | null;
    groups?: ReceptionGroupMembership.Raw[] | null;
    ungrouped_rank?: number | null;
    name: StrippedStr;
    description?: StrippedStr | null;
    variants: ReceptionServiceVariant.Raw[];
    kind?: ReceptionServiceKind.Raw | null;
    buffer_minutes?: number | null;
    service_location?: ServiceLocationType.Raw | null;
    add_ons?: ReceptionAddOn.Raw[] | null;
    max_participants?: number | null;
    capacity?: number | null;
    is_active?: boolean | null;
    any_staff_member?: boolean | null;
    staff_ids?: string[] | null;
    asset_ids?: string[] | null;
    advance_booking_minutes?: number | null;
    location_ids?: string[] | null;
    display_on_booking_page?: boolean | null;
    travel_minutes?: number | null;
    travel_before?: boolean | null;
    travel_after?: boolean | null;
    promotions?: ReceptionServicePromotion.Raw[] | null;
    id: string;
    created_at_unix?: UnixTimestamp | null;
    updated_at_unix?: UnixTimestamp | null;
    duration_minutes?: number | null;
    price?: number | null;
  }
}
