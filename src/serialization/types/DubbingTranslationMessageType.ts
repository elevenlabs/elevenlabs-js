import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { dubbingTranslationMessageType } from '../../api/types/DubbingTranslationMessageType';

export const DubbingTranslationMessageType: core.serialization.Schema<
  DubbingTranslationMessageType.Raw,
  ElevenLabs.DubbingTranslationMessageType
> = dubbingTranslationMessageType;

export declare namespace DubbingTranslationMessageType {
  export type Raw = 'translation';
}
