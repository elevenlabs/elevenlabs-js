import * as core from '../../core';
import { LanguagePairInfo, languagePairInfo } from './LanguagePairInfo';

export interface PairedLanguagesResponse {
  /** The list of available source-to-destination language mappings. */
  languagePairs: LanguagePairInfo[];
}
/**
 * zurg schema for the PairedLanguagesResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const pairedLanguagesResponse: core.serialization.Schema<any, PairedLanguagesResponse> =
  core.serialization.object({
    languagePairs: core.serialization.property(
      'language_pairs',
      core.serialization.list(core.serialization.lazy(() => languagePairInfo)),
    ),
  });
export const pairedLanguagesResponseResponse = pairedLanguagesResponse;
export const pairedLanguagesResponseRequest = pairedLanguagesResponse;
