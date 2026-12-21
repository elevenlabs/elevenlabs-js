import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyAudioIsolationV1AudioIsolationPostRequest,
  bodyAudioIsolationV1AudioIsolationPostResponse,
} from '../../../../api/resources/audioIsolation/types/BodyAudioIsolationV1AudioIsolationPost';
import type { AudioIsolationRequestFileFormat } from './AudioIsolationRequestFileFormat';

export const BodyAudioIsolationV1AudioIsolationPost: core.serialization.Schema<
  BodyAudioIsolationV1AudioIsolationPost.Raw,
  ElevenLabs.audioIsolation.BodyAudioIsolationV1AudioIsolationPost
> = bodyAudioIsolationV1AudioIsolationPostResponse;

export declare namespace BodyAudioIsolationV1AudioIsolationPost {
  export interface Raw {
    audio: core.file.Uploadable;
    file_format?: AudioIsolationRequestFileFormat.Raw | null;
    preview_b64?: string | null;
  }
}
