import * as core from '../../core';

export const QualityPresetType = {
  Standard: 'standard',
  High: 'high',
  Ultra: 'ultra',
  UltraLossless: 'ultra_lossless',
} as const;

export type QualityPresetType = (typeof QualityPresetType)[keyof typeof QualityPresetType];

export const qualityPresetType: core.serialization.Schema<any, QualityPresetType> =
  core.serialization.enum_(['standard', 'high', 'ultra', 'ultra_lossless']);
