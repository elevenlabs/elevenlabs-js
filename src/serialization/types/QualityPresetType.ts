import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { qualityPresetType } from '../../api/types/QualityPresetType';

export const QualityPresetType: core.serialization.Schema<
  QualityPresetType.Raw,
  ElevenLabs.QualityPresetType
> = qualityPresetType;

export declare namespace QualityPresetType {
  export type Raw = 'standard' | 'high' | 'ultra' | 'ultra_lossless';
}
