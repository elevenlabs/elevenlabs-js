import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  multipartMusicResponseRequest,
  multipartMusicResponseResponse,
} from '../../api/types/MultipartMusicResponse';
import type { DetailedMusicResponse } from './DetailedMusicResponse';

export const MultipartMusicResponse: core.serialization.Schema<
  MultipartMusicResponse.Raw,
  ElevenLabs.MultipartMusicResponse
> = multipartMusicResponseResponse;

export declare namespace MultipartMusicResponse {
  export interface Raw {
    metadata: DetailedMusicResponse.Raw;
    audio: string;
  }
}
