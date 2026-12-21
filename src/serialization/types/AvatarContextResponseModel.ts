import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  avatarContextResponseModelRequest,
  avatarContextResponseModelResponse,
} from '../../api/types/AvatarContextResponseModel';

export const AvatarContextResponseModel: core.serialization.Schema<
  AvatarContextResponseModel.Raw,
  ElevenLabs.AvatarContextResponseModel
> = avatarContextResponseModelResponse;

export declare namespace AvatarContextResponseModel {
  export interface Raw {
    avatar_id?: string | null;
    avatar_style_id?: string | null;
    avatar_name?: string | null;
    avatar_style_name?: string | null;
  }
}
