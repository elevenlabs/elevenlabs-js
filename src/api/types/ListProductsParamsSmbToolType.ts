import * as core from '../../core';

export const ListProductsParamsSmbToolType = {
  ListProducts: 'list_products',
} as const;

export type ListProductsParamsSmbToolType =
  (typeof ListProductsParamsSmbToolType)[keyof typeof ListProductsParamsSmbToolType];

export const listProductsParamsSmbToolType: core.serialization.Schema<
  any,
  ListProductsParamsSmbToolType
> = core.serialization.stringLiteral('list_products');
