import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { staticAssetReferenceType } from '../../api/types/StaticAssetReferenceType';

export const StaticAssetReferenceType: core.serialization.Schema<
  StaticAssetReferenceType.Raw,
  ElevenLabs.StaticAssetReferenceType
> = staticAssetReferenceType;

export declare namespace StaticAssetReferenceType {
  export type Raw = 'asset';
}
