import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { imageAvatarRequest, imageAvatarResponse } from '../../api/types/ImageAvatar';

export const ImageAvatar: core.serialization.Schema<ImageAvatar.Raw, ElevenLabs.ImageAvatar> =
  imageAvatarResponse;

export declare namespace ImageAvatar {
  export interface Raw {
    url?: string | null;
  }
}
