import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  singleLanguagesResponseRequest,
  singleLanguagesResponseResponse,
} from '../../api/types/SingleLanguagesResponse';
import type { LanguageInfo } from './LanguageInfo';

export const SingleLanguagesResponse: core.serialization.Schema<
  SingleLanguagesResponse.Raw,
  ElevenLabs.SingleLanguagesResponse
> = singleLanguagesResponseResponse;

export declare namespace SingleLanguagesResponse {
  export interface Raw {
    languages: LanguageInfo.Raw[];
  }
}
