import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  staticAssetReferenceRequest,
  staticAssetReferenceResponse,
} from '../../api/types/StaticAssetReference';
import type { StaticAssetReferenceType } from './StaticAssetReferenceType';

export const StaticAssetReference: core.serialization.Schema<
  StaticAssetReference.Raw,
  ElevenLabs.StaticAssetReference
> = staticAssetReferenceResponse as unknown as core.serialization.Schema<
  StaticAssetReference.Raw,
  ElevenLabs.StaticAssetReference
>;

export declare namespace StaticAssetReference {
  export interface Raw {
    type: StaticAssetReferenceType.Raw;
    asset_id: string;
  }
}
