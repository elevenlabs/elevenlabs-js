import * as core from '../../core';

export const OwnerListProductsParamsSmbToolType = {
  OwnerListProducts: 'owner_list_products',
} as const;

export type OwnerListProductsParamsSmbToolType =
  (typeof OwnerListProductsParamsSmbToolType)[keyof typeof OwnerListProductsParamsSmbToolType];

export const ownerListProductsParamsSmbToolType: core.serialization.Schema<
  any,
  OwnerListProductsParamsSmbToolType
> = core.serialization.stringLiteral('owner_list_products');
