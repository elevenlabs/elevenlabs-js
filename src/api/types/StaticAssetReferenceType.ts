import * as core from '../../core';

export const StaticAssetReferenceType = {
  Asset: 'asset',
} as const;

export type StaticAssetReferenceType =
  (typeof StaticAssetReferenceType)[keyof typeof StaticAssetReferenceType];

export const staticAssetReferenceType: core.serialization.Schema<any, StaticAssetReferenceType> =
  core.serialization.stringLiteral('asset');
