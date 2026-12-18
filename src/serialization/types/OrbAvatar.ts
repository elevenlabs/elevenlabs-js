import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { orbAvatarRequest, orbAvatarResponse } from '../../api/types/OrbAvatar';

export const OrbAvatar: core.serialization.Schema<OrbAvatar.Raw, ElevenLabs.OrbAvatar> =
  orbAvatarResponse;

export declare namespace OrbAvatar {
  export interface Raw {
    color_1?: string | null;
    color_2?: string | null;
  }
}
