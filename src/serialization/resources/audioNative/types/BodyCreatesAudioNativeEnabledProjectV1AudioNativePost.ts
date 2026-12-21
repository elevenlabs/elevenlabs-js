import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import {
  bodyCreatesAudioNativeEnabledProjectV1AudioNativePostRequest,
  bodyCreatesAudioNativeEnabledProjectV1AudioNativePostResponse,
} from '../../../../api/resources/audioNative/types/BodyCreatesAudioNativeEnabledProjectV1AudioNativePost';
import type { CreateAudioNativeRequestApplyTextNormalization } from './CreateAudioNativeRequestApplyTextNormalization';

export const BodyCreatesAudioNativeEnabledProjectV1AudioNativePost: core.serialization.Schema<
  BodyCreatesAudioNativeEnabledProjectV1AudioNativePost.Raw,
  ElevenLabs.audioNative.BodyCreatesAudioNativeEnabledProjectV1AudioNativePost
> = bodyCreatesAudioNativeEnabledProjectV1AudioNativePostResponse;

export declare namespace BodyCreatesAudioNativeEnabledProjectV1AudioNativePost {
  export interface Raw {
    name: string;
    image?: string | null;
    author?: string | null;
    title?: string | null;
    small?: boolean | null;
    text_color?: string | null;
    background_color?: string | null;
    sessionization?: number | null;
    voice_id?: string | null;
    model_id?: string | null;
    file?: core.file.Uploadable | null;
    auto_convert?: boolean | null;
    apply_text_normalization?: CreateAudioNativeRequestApplyTextNormalization.Raw | null;
    pronunciation_dictionary_locators?: string[] | null;
  }
}
