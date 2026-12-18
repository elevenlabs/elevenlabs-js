import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  discountResponseModelRequest,
  discountResponseModelResponse,
} from '../../api/types/DiscountResponseModel';

export const DiscountResponseModel: core.serialization.Schema<
  DiscountResponseModel.Raw,
  ElevenLabs.DiscountResponseModel
> = discountResponseModelResponse;

export declare namespace DiscountResponseModel {
  export interface Raw {
    discount_percent_off?: number | null;
    discount_amount_off?: number | null;
  }
}
