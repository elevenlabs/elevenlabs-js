import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { assetResponseRequest, assetResponseResponse } from '../../api/types/AssetResponse';

export const AssetResponse: core.serialization.Schema<AssetResponse.Raw, ElevenLabs.AssetResponse> =
  assetResponseResponse;

export declare namespace AssetResponse {
  export interface Raw {
    asset_id: string;
    name: string;
    mime_type: string;
    created_at_unix: number;
    content_url: string | null;
  }
}
