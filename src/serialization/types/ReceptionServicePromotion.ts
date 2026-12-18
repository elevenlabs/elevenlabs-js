import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  receptionServicePromotionRequest,
  receptionServicePromotionResponse,
} from '../../api/types/ReceptionServicePromotion';
import type { PromotionTarget } from './PromotionTarget';
import type { StrippedStr } from '../../api/types/StrippedStr';

export const ReceptionServicePromotion: core.serialization.Schema<
  ReceptionServicePromotion.Raw,
  ElevenLabs.ReceptionServicePromotion
> = receptionServicePromotionResponse;

export declare namespace ReceptionServicePromotion {
  export interface Raw {
    id?: string | null;
    name: StrippedStr;
    target?: PromotionTarget.Raw | null;
    variant_id?: string | null;
    add_on_id?: string | null;
    promotional_price: number;
    days_of_week?: number[] | null;
    start_date: string;
    end_date: string;
    is_active?: boolean | null;
  }
}
