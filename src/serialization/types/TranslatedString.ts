import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  translatedStringRequest,
  translatedStringResponse,
} from '../../api/types/TranslatedString';

export const TranslatedString: core.serialization.Schema<
  TranslatedString.Raw,
  ElevenLabs.TranslatedString
> = translatedStringResponse;

export declare namespace TranslatedString {
  export interface Raw {
    value: string;
  }
}
