import * as core from '../../core';

export const CreateProductParamsSmbToolType = {
  CreateProduct: 'create_product',
} as const;

export type CreateProductParamsSmbToolType =
  (typeof CreateProductParamsSmbToolType)[keyof typeof CreateProductParamsSmbToolType];

export const createProductParamsSmbToolType: core.serialization.Schema<
  any,
  CreateProductParamsSmbToolType
> = core.serialization.stringLiteral('create_product');
