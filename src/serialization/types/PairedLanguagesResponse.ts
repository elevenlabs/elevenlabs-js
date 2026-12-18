import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  pairedLanguagesResponseRequest,
  pairedLanguagesResponseResponse,
} from '../../api/types/PairedLanguagesResponse';
import type { LanguagePairInfo } from './LanguagePairInfo';

export const PairedLanguagesResponse: core.serialization.Schema<
  PairedLanguagesResponse.Raw,
  ElevenLabs.PairedLanguagesResponse
> = pairedLanguagesResponseResponse;

export declare namespace PairedLanguagesResponse {
  export interface Raw {
    language_pairs: LanguagePairInfo.Raw[];
  }
}
