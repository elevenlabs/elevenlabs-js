import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { urlAvatarRequest, urlAvatarResponse } from '../../api/types/UrlAvatar';

export const UrlAvatar: core.serialization.Schema<UrlAvatar.Raw, ElevenLabs.UrlAvatar> =
  urlAvatarResponse;

export declare namespace UrlAvatar {
  export interface Raw {
    custom_url?: string | null;
  }
}
