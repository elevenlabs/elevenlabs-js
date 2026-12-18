import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  assetListResponseRequest,
  assetListResponseResponse,
} from '../../api/types/AssetListResponse';
import type { AssetResponse } from './AssetResponse';

export const AssetListResponse: core.serialization.Schema<
  AssetListResponse.Raw,
  ElevenLabs.AssetListResponse
> = assetListResponseResponse;

export declare namespace AssetListResponse {
  export interface Raw {
    assets: AssetResponse.Raw[];
    next_cursor: string | null;
    has_more?: boolean | null;
  }
}
