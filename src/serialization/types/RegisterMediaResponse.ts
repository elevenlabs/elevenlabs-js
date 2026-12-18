import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  registerMediaResponseRequest,
  registerMediaResponseResponse,
} from '../../api/types/RegisterMediaResponse';
import type { MediaId } from '../../api/types/MediaId';

export const RegisterMediaResponse: core.serialization.Schema<
  RegisterMediaResponse.Raw,
  ElevenLabs.RegisterMediaResponse
> = registerMediaResponseResponse;

export declare namespace RegisterMediaResponse {
  export interface Raw {
    media_id: MediaId;
  }
}
