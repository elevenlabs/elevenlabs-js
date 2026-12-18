import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyUploadAssetV1AssetsPostRequest,
  bodyUploadAssetV1AssetsPostResponse,
} from '../../../../api/resources/assets/types/BodyUploadAssetV1AssetsPost';

export const BodyUploadAssetV1AssetsPost: core.serialization.Schema<
  BodyUploadAssetV1AssetsPost.Raw,
  ElevenLabs.assets.BodyUploadAssetV1AssetsPost
> = bodyUploadAssetV1AssetsPostResponse;

export declare namespace BodyUploadAssetV1AssetsPost {
  export interface Raw {
    asset: core.file.Uploadable;
    name: string;
  }
}
