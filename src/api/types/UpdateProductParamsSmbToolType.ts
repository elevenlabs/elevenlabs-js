import * as core from '../../core';

export const UpdateProductParamsSmbToolType = {
  UpdateProduct: 'update_product',
} as const;

export type UpdateProductParamsSmbToolType =
  (typeof UpdateProductParamsSmbToolType)[keyof typeof UpdateProductParamsSmbToolType];

export const updateProductParamsSmbToolType: core.serialization.Schema<
  any,
  UpdateProductParamsSmbToolType
> = core.serialization.stringLiteral('update_product');
