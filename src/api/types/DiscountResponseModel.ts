import * as core from '../../core';

export interface DiscountResponseModel {
  /** The discount applied to the invoice. E.g. [20.0f] for 20% off. */
  discountPercentOff?: number;
  /** The discount applied to the invoice. E.g. [20.0f] for 20 cents off. */
  discountAmountOff?: number;
}
/**
 * zurg schema for the DiscountResponseModel model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const discountResponseModel: core.serialization.Schema<any, DiscountResponseModel> =
  core.serialization.object({
    discountPercentOff: core.serialization.property(
      'discount_percent_off',
      core.serialization.number().optional(),
    ),
    discountAmountOff: core.serialization.property(
      'discount_amount_off',
      core.serialization.number().optional(),
    ),
  });
export const discountResponseModelResponse = discountResponseModel;
export const discountResponseModelRequest = discountResponseModel;
