import type * as ElevenLabs from '../../api';
import * as core from '../../core';
import {
  languagesResponseRequest,
  languagesResponseResponse,
} from '../../api/types/LanguagesResponse';
import type { PairedLanguagesResponse as _PairedLanguagesResponse } from './PairedLanguagesResponse';
import type { SingleLanguagesResponse as _SingleLanguagesResponse } from './SingleLanguagesResponse';

export const LanguagesResponse: core.serialization.Schema<
  LanguagesResponse.Raw,
  ElevenLabs.LanguagesResponse
> = languagesResponseResponse;

export declare namespace LanguagesResponse {
  export type Raw = LanguagesResponse.Pair | LanguagesResponse.Single;

  export interface Pair extends _PairedLanguagesResponse.Raw {
    kind: 'pair';
  }
  export interface Single extends _SingleLanguagesResponse.Raw {
    kind: 'single';
  }
}
