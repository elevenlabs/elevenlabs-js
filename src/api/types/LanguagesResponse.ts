import * as core from '../../core';
import {
  PairedLanguagesResponse as _PairedLanguagesResponse,
  pairedLanguagesResponse,
} from './PairedLanguagesResponse';
import {
  SingleLanguagesResponse as _SingleLanguagesResponse,
  singleLanguagesResponse,
} from './SingleLanguagesResponse';

export type LanguagesResponse = LanguagesResponse.Pair | LanguagesResponse.Single;

export namespace LanguagesResponse {
  export interface Pair extends _PairedLanguagesResponse {
    kind: 'pair';
  }
  export interface Single extends _SingleLanguagesResponse {
    kind: 'single';
  }
}

export const languagesResponse: core.serialization.Schema<any, LanguagesResponse> =
  core.serialization.union(core.serialization.discriminant('kind', 'kind'), {
    pair: core.serialization.lazyObject(
      () => pairedLanguagesResponse as unknown as core.serialization.ObjectSchema<any, any>,
    ),
    single: core.serialization.lazyObject(
      () => singleLanguagesResponse as unknown as core.serialization.ObjectSchema<any, any>,
    ),
  });
export const languagesResponseResponse = languagesResponse;
export const languagesResponseRequest = languagesResponse;
