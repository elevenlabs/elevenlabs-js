import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  shareOptionResponseModelRequest,
  shareOptionResponseModelResponse,
} from '../../api/types/ShareOptionResponseModel';
import type { ShareOptionResponseModelType } from './ShareOptionResponseModelType';

export const ShareOptionResponseModel: core.serialization.Schema<
  ShareOptionResponseModel.Raw,
  ElevenLabs.ShareOptionResponseModel
> = shareOptionResponseModelResponse;

export declare namespace ShareOptionResponseModel {
  export interface Raw {
    name: string;
    id: string;
    type: ShareOptionResponseModelType.Raw;
  }
}
