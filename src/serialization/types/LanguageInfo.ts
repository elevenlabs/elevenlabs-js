import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import { languageInfoRequest, languageInfoResponse } from '../../api/types/LanguageInfo';

export const LanguageInfo: core.serialization.Schema<LanguageInfo.Raw, ElevenLabs.LanguageInfo> =
  languageInfoResponse;

export declare namespace LanguageInfo {
  export interface Raw {
    code: string;
    label: string;
  }
}
