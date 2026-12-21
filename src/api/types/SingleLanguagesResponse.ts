import * as core from '../../core';
import { LanguageInfo, languageInfo } from './LanguageInfo';

export interface SingleLanguagesResponse {
  /** The list of available languages. */
  languages: LanguageInfo[];
}
/**
 * zurg schema for the SingleLanguagesResponse model — one schema for both directions (parse: wire
 * -> app, json: app -> wire); see zurg-schema-from-model.ts.
 */
export const singleLanguagesResponse: core.serialization.Schema<any, SingleLanguagesResponse> =
  core.serialization.object({
    languages: core.serialization.list(core.serialization.lazy(() => languageInfo)),
  });
export const singleLanguagesResponseResponse = singleLanguagesResponse;
export const singleLanguagesResponseRequest = singleLanguagesResponse;
