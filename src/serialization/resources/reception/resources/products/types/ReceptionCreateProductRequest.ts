import type * as ElevenLabs from '../../../../../../api';
import * as core from '../../../../../../core';
import {
  receptionCreateProductRequestRequest,
  receptionCreateProductRequestResponse,
} from '../../../../../../api/resources/reception/resources/products/types/ReceptionCreateProductRequest';
import type { OrderFulfillmentType } from '../../../../../types/OrderFulfillmentType';
import type { PricingMode } from '../../../../../types/PricingMode';
import type { ReceptionGroupMembership } from '../../../../../types/ReceptionGroupMembership';
import type { ReceptionIntakeQuestion } from '../../../../../types/ReceptionIntakeQuestion';
import type { StrippedStr } from '../../../../../../api/types/StrippedStr';

export const ReceptionCreateProductRequest: core.serialization.Schema<
  ReceptionCreateProductRequest.Raw,
  ElevenLabs.reception.products.ReceptionCreateProductRequest
> = receptionCreateProductRequestResponse as unknown as core.serialization.Schema<
  ReceptionCreateProductRequest.Raw,
  ElevenLabs.reception.products.ReceptionCreateProductRequest
>;

export declare namespace ReceptionCreateProductRequest {
  export interface Raw {
    pricing_mode?: PricingMode.Raw | null;
    intake_questions?: ReceptionIntakeQuestion.Raw[] | null;
    groups?: ReceptionGroupMembership.Raw[] | null;
    ungrouped_rank?: number | null;
    name: StrippedStr;
    description?: StrippedStr | null;
    price?: number | null;
    is_active?: boolean | null;
    orderable?: boolean | null;
    allowed_fulfillment_types?: OrderFulfillmentType.Raw[] | null;
    location_ids?: string[] | null;
    track_quantity?: boolean | null;
  }
}
