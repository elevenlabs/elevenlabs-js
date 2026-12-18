import * as core from '../../core';

export const UpdateAssetParamsSmbToolType = {
  UpdateAsset: 'update_asset',
} as const;

export type UpdateAssetParamsSmbToolType =
  (typeof UpdateAssetParamsSmbToolType)[keyof typeof UpdateAssetParamsSmbToolType];

export const updateAssetParamsSmbToolType: core.serialization.Schema<
  any,
  UpdateAssetParamsSmbToolType
> = core.serialization.stringLiteral('update_asset');
