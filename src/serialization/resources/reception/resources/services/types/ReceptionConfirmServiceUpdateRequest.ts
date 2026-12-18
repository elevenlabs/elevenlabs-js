import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  receptionConfirmServiceUpdateRequestRequest,
  receptionConfirmServiceUpdateRequestResponse,
} from '../../../../../../api/resources/reception/resources/services/types/ReceptionConfirmServiceUpdateRequest';
import type { PricingMode } from '../../../../../types/PricingMode';
import type { ReceptionAddOn } from '../../../../../types/ReceptionAddOn';
import type { ReceptionGroupMembership } from '../../../../../types/ReceptionGroupMembership';
import type { ReceptionIntakeQuestion } from '../../../../../types/ReceptionIntakeQuestion';
import type { ReceptionServiceKind } from '../../../../../types/ReceptionServiceKind';
import type { ReceptionServicePromotion } from '../../../../../types/ReceptionServicePromotion';
import type { ReceptionServiceVariant } from '../../../../../types/ReceptionServiceVariant';
import type { ServiceLocationType } from '../../../../../types/ServiceLocationType';
import type { StrippedStr } from '../../../../../../api/types/StrippedStr';

export const ReceptionConfirmServiceUpdateRequest: core.serialization.Schema<
  ReceptionConfirmServiceUpdateRequest.Raw,
  ElevenLabs.reception.services.ReceptionConfirmServiceUpdateRequest
> = receptionConfirmServiceUpdateRequestResponse as unknown as core.serialization.Schema<
  ReceptionConfirmServiceUpdateRequest.Raw,
  ElevenLabs.reception.services.ReceptionConfirmServiceUpdateRequest
>;

export declare namespace ReceptionConfirmServiceUpdateRequest {
  export interface Raw {
    pricing_mode?: PricingMode.Raw | null;
    intake_questions?: ReceptionIntakeQuestion.Raw[] | null;
    groups?: ReceptionGroupMembership.Raw[] | null;
    ungrouped_rank?: number | null;
    name?: StrippedStr | null;
    description?: StrippedStr | null;
    variants?: ReceptionServiceVariant.Raw[] | null;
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
    duration_minutes?: number | null;
    price?: number | null;
  }
}
