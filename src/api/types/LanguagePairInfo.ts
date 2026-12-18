import * as core from '../../core';
import { LanguageInfo, languageInfo } from './LanguageInfo';

export interface LanguagePairInfo {
  sourceLanguage: LanguageInfo;
  /** The available destination languages for this source language. */
  destinationLanguages: LanguageInfo[];
}
/**
 * zurg schema for the LanguagePairInfo model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const languagePairInfo: core.serialization.Schema<any, LanguagePairInfo> =
  core.serialization.object({
    sourceLanguage: core.serialization.property(
      'source_language',
      core.serialization.lazy(() => languageInfo),
    ),
    destinationLanguages: core.serialization.property(
      'destination_languages',
      core.serialization.list(core.serialization.lazy(() => languageInfo)),
    ),
  });
export const languagePairInfoResponse = languagePairInfo;
export const languagePairInfoRequest = languagePairInfo;
