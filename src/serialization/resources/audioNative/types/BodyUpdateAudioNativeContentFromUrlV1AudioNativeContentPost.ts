import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPostRequest,
  bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPostResponse,
} from '../../../../api/resources/audioNative/types/BodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost';

export const BodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost: core.serialization.Schema<
  BodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost.Raw,
  ElevenLabs.audioNative.BodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost
> = bodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPostResponse;

export declare namespace BodyUpdateAudioNativeContentFromUrlV1AudioNativeContentPost {
  export interface Raw {
    url: string;
    author?: string | null;
    title?: string | null;
  }
}
