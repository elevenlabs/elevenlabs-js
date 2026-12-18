import * as core from '../../core';

export const OwnerListAssetsParamsSmbToolType = {
  OwnerListAssets: 'owner_list_assets',
} as const;

export type OwnerListAssetsParamsSmbToolType =
  (typeof OwnerListAssetsParamsSmbToolType)[keyof typeof OwnerListAssetsParamsSmbToolType];

export const ownerListAssetsParamsSmbToolType: core.serialization.Schema<
  any,
  OwnerListAssetsParamsSmbToolType
> = core.serialization.stringLiteral('owner_list_assets');
