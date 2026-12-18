import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { subtitlingTranslationErrorMessageType } from '../../api/types/SubtitlingTranslationErrorMessageType';

export const SubtitlingTranslationErrorMessageType: core.serialization.Schema<
  SubtitlingTranslationErrorMessageType.Raw,
  ElevenLabs.SubtitlingTranslationErrorMessageType
> = subtitlingTranslationErrorMessageType;

export declare namespace SubtitlingTranslationErrorMessageType {
  export type Raw = 'translation_error';
}
