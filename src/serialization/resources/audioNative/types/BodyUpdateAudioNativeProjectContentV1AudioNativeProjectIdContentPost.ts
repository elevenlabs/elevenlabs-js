import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPostRequest,
  bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPostResponse,
} from '../../../../api/resources/audioNative/types/BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost';

export const BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost: core.serialization.Schema<
  BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost.Raw,
  ElevenLabs.audioNative.BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost
> = bodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPostResponse;

export declare namespace BodyUpdateAudioNativeProjectContentV1AudioNativeProjectIdContentPost {
  export interface Raw {
    file?: core.file.Uploadable | null;
    auto_convert?: boolean | null;
    auto_publish?: boolean | null;
  }
}
