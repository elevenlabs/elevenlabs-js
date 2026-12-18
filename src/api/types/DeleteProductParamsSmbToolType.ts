import * as core from '../../core';

export const DeleteProductParamsSmbToolType = {
  DeleteProduct: 'delete_product',
} as const;

export type DeleteProductParamsSmbToolType =
  (typeof DeleteProductParamsSmbToolType)[keyof typeof DeleteProductParamsSmbToolType];

export const deleteProductParamsSmbToolType: core.serialization.Schema<
  any,
  DeleteProductParamsSmbToolType
> = core.serialization.stringLiteral('delete_product');
