import * as core from '../../core';

export const CreateAssetParamsSmbToolType = {
  CreateAsset: 'create_asset',
} as const;

export type CreateAssetParamsSmbToolType =
  (typeof CreateAssetParamsSmbToolType)[keyof typeof CreateAssetParamsSmbToolType];

export const createAssetParamsSmbToolType: core.serialization.Schema<
  any,
  CreateAssetParamsSmbToolType
> = core.serialization.stringLiteral('create_asset');
