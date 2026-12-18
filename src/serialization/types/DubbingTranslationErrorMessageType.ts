import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingTranslationErrorMessageType } from '../../api/types/DubbingTranslationErrorMessageType';

export const DubbingTranslationErrorMessageType: core.serialization.Schema<
  DubbingTranslationErrorMessageType.Raw,
  ElevenLabs.DubbingTranslationErrorMessageType
> = dubbingTranslationErrorMessageType;

export declare namespace DubbingTranslationErrorMessageType {
  export type Raw = 'translation_error';
}
