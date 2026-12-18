import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  receptionUpdateProductRequestPatchRequest,
  receptionUpdateProductRequestPatchResponse,
} from '../../../../../../api/resources/reception/resources/products/types/ReceptionUpdateProductRequestPatch';
import type { OrderFulfillmentType } from '../../../../../types/OrderFulfillmentType';
import type { PricingMode } from '../../../../../types/PricingMode';
import type { ReceptionGroupMembership } from '../../../../../types/ReceptionGroupMembership';
import type { ReceptionIntakeQuestion } from '../../../../../types/ReceptionIntakeQuestion';
import type { StrippedStr } from '../../../../../../api/types/StrippedStr';

export const ReceptionUpdateProductRequestPatch: core.serialization.Schema<
  ReceptionUpdateProductRequestPatch.Raw,
  ElevenLabs.reception.products.ReceptionUpdateProductRequestPatch
> = receptionUpdateProductRequestPatchResponse as unknown as core.serialization.Schema<
  ReceptionUpdateProductRequestPatch.Raw,
  ElevenLabs.reception.products.ReceptionUpdateProductRequestPatch
>;

export declare namespace ReceptionUpdateProductRequestPatch {
  export interface Raw {
    pricing_mode?: PricingMode.Raw | null;
    intake_questions?: ReceptionIntakeQuestion.Raw[] | null;
    groups?: ReceptionGroupMembership.Raw[] | null;
    ungrouped_rank?: number | null;
    name?: StrippedStr | null;
    description?: StrippedStr | null;
    price?: number | null;
    is_active?: boolean | null;
    orderable?: boolean | null;
    allowed_fulfillment_types?: OrderFulfillmentType.Raw[] | null;
    location_ids?: string[] | null;
    track_quantity?: boolean | null;
  }
}
