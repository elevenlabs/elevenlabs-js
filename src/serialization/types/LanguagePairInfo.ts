import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  languagePairInfoRequest,
  languagePairInfoResponse,
} from '../../api/types/LanguagePairInfo';
import type { LanguageInfo } from './LanguageInfo';

export const LanguagePairInfo: core.serialization.Schema<
  LanguagePairInfo.Raw,
  ElevenLabs.LanguagePairInfo
> = languagePairInfoResponse;

export declare namespace LanguagePairInfo {
  export interface Raw {
    source_language: LanguageInfo.Raw;
    destination_languages: LanguageInfo.Raw[];
  }
}
