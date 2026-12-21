import type * as ElevenLabs from '../../../../api';
import * as core from '../../../../core';
import { createAudioNativeRequestApplyTextNormalization } from '../../../../api/resources/audioNative/types/CreateAudioNativeRequestApplyTextNormalization';

export const CreateAudioNativeRequestApplyTextNormalization: core.serialization.Schema<
  CreateAudioNativeRequestApplyTextNormalization.Raw,
  ElevenLabs.audioNative.CreateAudioNativeRequestApplyTextNormalization
> = createAudioNativeRequestApplyTextNormalization;

export declare namespace CreateAudioNativeRequestApplyTextNormalization {
  export type Raw = 'auto' | 'on' | 'off' | 'apply_english';
}
