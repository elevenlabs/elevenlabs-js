import * as core from '../../core';

export const DeleteAssetParamsSmbToolType = {
  DeleteAsset: 'delete_asset',
} as const;

export type DeleteAssetParamsSmbToolType =
  (typeof DeleteAssetParamsSmbToolType)[keyof typeof DeleteAssetParamsSmbToolType];

export const deleteAssetParamsSmbToolType: core.serialization.Schema<
  any,
  DeleteAssetParamsSmbToolType
> = core.serialization.stringLiteral('delete_asset');
