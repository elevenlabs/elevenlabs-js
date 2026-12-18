import * as core from '../../core';

export const ListAssetsParamsSmbToolType = {
  ListAssets: 'list_assets',
} as const;

export type ListAssetsParamsSmbToolType =
  (typeof ListAssetsParamsSmbToolType)[keyof typeof ListAssetsParamsSmbToolType];

export const listAssetsParamsSmbToolType: core.serialization.Schema<
  any,
  ListAssetsParamsSmbToolType
> = core.serialization.stringLiteral('list_assets');
