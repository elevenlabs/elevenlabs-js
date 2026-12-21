import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionProductRequest,
  receptionProductResponse,
} from '../../api/types/ReceptionProduct';
import type { OrderFulfillmentType } from './OrderFulfillmentType';
import type { PricingMode } from './PricingMode';
import type { ReceptionGroupMembership } from './ReceptionGroupMembership';
import type { ReceptionIntakeQuestion } from './ReceptionIntakeQuestion';
import type { StrippedStr } from '../../api/types/StrippedStr';
import type { UnixTimestamp } from '../../api/types/UnixTimestamp';

export const ReceptionProduct: core.serialization.Schema<
  ReceptionProduct.Raw,
  ElevenLabs.ReceptionProduct
> = receptionProductResponse;

export declare namespace ReceptionProduct {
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
    stock?: Record<string, number> | null;
    id: string;
    created_at_unix?: UnixTimestamp | null;
    updated_at_unix?: UnixTimestamp | null;
  }
}
